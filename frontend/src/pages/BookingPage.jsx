import { useEffect, useState } from 'react'

const APPOINTMENT_STORAGE_KEY = 'medcare-appointments'

const initialForm = {
  patientName: '',
  patientEmail: '',
  doctorId: '',
  date: '',
  timeSlot: '',
}

function saveAppointmentToStorage(appointment) {
  const existingAppointments = JSON.parse(localStorage.getItem(APPOINTMENT_STORAGE_KEY) || '[]')
  const updatedAppointments = [appointment, ...existingAppointments].slice(0, 6)
  localStorage.setItem(APPOINTMENT_STORAGE_KEY, JSON.stringify(updatedAppointments))

  window.dispatchEvent(new CustomEvent('medcare-appointment-booked', {
    detail: updatedAppointments,
  }))
}

function BookingPage() {
  const [formData, setFormData] = useState(initialForm)
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [submittedAppointment, setSubmittedAppointment] = useState(null)

  useEffect(() => {
    async function fetchDoctors() {
      try {
        const response = await fetch('http://localhost:5000/api/v1/doctors')
        if (!response.ok) {
          throw new Error('Unable to load doctors.')
        }
        setDoctors(await response.json())
      } catch (requestError) {
        setError(requestError.message)
      } finally {
        setLoading(false)
      }
    }

    fetchDoctors()
  }, [])

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((currentData) => ({ ...currentData, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!formData.patientName.trim() || !formData.patientEmail.trim() || !formData.doctorId || !formData.date || !formData.timeSlot) {
      setError('Please complete all fields before confirming your booking.')
      return
    }

    setSubmitting(true)

    try {
      const patientResponse = await fetch('http://localhost:5000/api/v1/patients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.patientName.trim(),
          email: formData.patientEmail.trim(),
        }),
      })
      const patient = await patientResponse.json()
      if (!patientResponse.ok) {
        throw new Error(patient.message || 'Unable to create patient.')
      }

      const appointmentResponse = await fetch('http://localhost:5000/api/v1/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientId: patient._id,
          doctorId: formData.doctorId,
          date: formData.date,
          timeSlot: formData.timeSlot,
        }),
      })
      const appointment = await appointmentResponse.json()
      if (!appointmentResponse.ok) {
        throw new Error(appointment.message || 'Unable to create appointment.')
      }

      const selectedDoctor = doctors.find((doctor) => doctor._id === formData.doctorId)
      const bookingRecord = {
        ...appointment,
        patientName: formData.patientName.trim(),
        doctorName: selectedDoctor ? selectedDoctor.name : 'Selected doctor',
        date: formData.date,
        timeSlot: formData.timeSlot,
        status: appointment.status || 'pending',
      }

      setSubmittedAppointment(bookingRecord)
      saveAppointmentToStorage(bookingRecord)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="content-page booking-page">
      <section className="page-intro">
        <p className="eyebrow">Simple scheduling</p>
        <h1>Book your appointment.</h1>
        <p>Tell us a few details and we will keep your visit organized.</p>
      </section>

      <section className="booking-layout">
        <form className="booking-form" onSubmit={handleSubmit}>
          <label htmlFor="patientName">Patient name</label>
          <input id="patientName" name="patientName" value={formData.patientName} onChange={handleChange} required />
          <label htmlFor="patientEmail">Patient email</label>
          <input id="patientEmail" name="patientEmail" type="email" value={formData.patientEmail} onChange={handleChange} required />
          <label htmlFor="doctorId">Doctor name</label>
          <select id="doctorId" name="doctorId" value={formData.doctorId} onChange={handleChange} required disabled={loading}>
            <option value="">{loading ? 'Loading doctors...' : 'Select a doctor'}</option>
            {doctors.map((doctor) => (
              <option value={doctor._id} key={doctor._id}>{doctor.name}</option>
            ))}
          </select>
          <label htmlFor="date">Appointment date</label>
          <input id="date" name="date" type="date" value={formData.date} onChange={handleChange} required />
          <label htmlFor="timeSlot">Time slot</label>
          <select id="timeSlot" name="timeSlot" value={formData.timeSlot} onChange={handleChange} required>
            <option value="">Select a time</option>
            <option value="09:00 AM">09:00 AM</option>
            <option value="10:30 AM">10:30 AM</option>
            <option value="02:00 PM">02:00 PM</option>
            <option value="04:30 PM">04:30 PM</option>
          </select>
          <button className="primary-button" type="submit" disabled={loading || submitting || doctors.length === 0}>
            {submitting ? 'Confirming...' : 'Confirm booking'}
          </button>
          {error && <p className="error-message">{error}</p>}
        </form>

        <aside className="booking-preview">
          <p className="eyebrow">Booking preview</p>
          <h2>{formData.patientName ? `Hello, ${formData.patientName.trim()}.` : 'Your appointment starts here.'}</h2>
          <p>
            {submittedAppointment
              ? `Appointment confirmed for ${submittedAppointment.patientName} with ${submittedAppointment.doctorName} on ${submittedAppointment.date} at ${submittedAppointment.timeSlot}.`
              : 'Complete the form to see your booking details.'}
          </p>
        </aside>
      </section>
    </div>
  )
}

export default BookingPage
