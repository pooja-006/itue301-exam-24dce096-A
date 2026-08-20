function AppointmentCard({ patientName, doctorName, date, timeSlot, status }) {
  return (
    <article className={`appointment-card ${status.toLowerCase()}`}>
      <div className="appointment-card__topline">
        <span className="appointment-label">Appointment</span>
        <span className="status-badge">{status}</span>
      </div>
      <h3>{doctorName}</h3>
      <p className="patient-name">For {patientName}</p>
      <div className="appointment-details">
        <span>{date}</span>
        <span>{timeSlot}</span>
      </div>
    </article>
  )
}

export default AppointmentCard
