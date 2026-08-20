import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AppointmentCard from '../components/AppointmentCard'

const APPOINTMENT_STORAGE_KEY = 'medcare-appointments'

function formatDate(dateValue) {
  if (!dateValue) {
    return ''
  }

  const date = new Date(dateValue)
  if (Number.isNaN(date.getTime())) {
    return dateValue
  }

  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function readAppointments() {
  try {
    const storedAppointments = JSON.parse(localStorage.getItem(APPOINTMENT_STORAGE_KEY) || '[]')
    return Array.isArray(storedAppointments) ? storedAppointments : []
  } catch {
    return []
  }
}

function HomePage() {
  const [savedAppointments, setSavedAppointments] = useState([])

  useEffect(() => {
    const updateAppointments = () => {
      setSavedAppointments(readAppointments())
    }

    updateAppointments()
    window.addEventListener('medcare-appointment-booked', updateAppointments)

    return () => {
      window.removeEventListener('medcare-appointment-booked', updateAppointments)
    }
  }, [])

  const cards = [
    ...savedAppointments.map((appointment) => (
      <AppointmentCard
        key={appointment._id || `${appointment.patientName}-${appointment.date}-${appointment.timeSlot}`}
        patientName={appointment.patientName}
        doctorName={appointment.doctorName}
        date={formatDate(appointment.date)}
        timeSlot={appointment.timeSlot}
        status={appointment.status ? appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1) : 'Pending'}
      />
    )),
    <AppointmentCard key="sample-1" patientName="Ananya Shah" doctorName="Dr. Meera Iyer" date="18 Sep 2026" timeSlot="10:30 AM" status="Confirmed" />,
    <AppointmentCard key="sample-2" patientName="Rohan Mehta" doctorName="Dr. Arjun Rao" date="21 Sep 2026" timeSlot="02:00 PM" status="Pending" />,
    <AppointmentCard key="sample-3" patientName="Kavya Nair" doctorName="Dr. Neha Kapoor" date="24 Sep 2026" timeSlot="11:15 AM" status="Cancelled" />,
  ]

  return (
    <div className="content-page home-page">
      <section className="hero-section">
        <div>
          <p className="eyebrow">Your health, thoughtfully scheduled</p>
          <h1>Better care starts with the right appointment.</h1>
          <p className="hero-copy">Find trusted specialists and book a time that works for you.</p>
          <Link className="primary-button" to="/booking">Book an appointment</Link>
        </div>
        <div className="hero-stat">
          <span className="stat-number">24/7</span>
          <span>care coordination</span>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">At a glance</p>
            <h2>Sample appointments</h2>
          </div>
          <Link className="text-link" to="/doctors">View doctors</Link>
        </div>
        <div className="appointment-grid">
          {cards}
        </div>
      </section>
    </div>
  )
}

export default HomePage
