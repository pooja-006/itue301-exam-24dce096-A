import { Link } from 'react-router-dom'
import AppointmentCard from '../components/AppointmentCard'

function HomePage() {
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
          <AppointmentCard patientName="Ananya Shah" doctorName="Dr. Meera Iyer" date="18 Sep 2026" timeSlot="10:30 AM" status="Confirmed" />
          <AppointmentCard patientName="Rohan Mehta" doctorName="Dr. Arjun Rao" date="21 Sep 2026" timeSlot="02:00 PM" status="Pending" />
          <AppointmentCard patientName="Kavya Nair" doctorName="Dr. Neha Kapoor" date="24 Sep 2026" timeSlot="11:15 AM" status="Cancelled" />
        </div>
      </section>
    </div>
  )
}

export default HomePage
