import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function DoctorsPage() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchDoctors() {
      try {
        const response = await fetch('http://localhost:5000/api/v1/doctors')

        if (!response.ok) {
          throw new Error('Unable to load doctors.')
        }

        const doctors = await response.json()
        setData(doctors)
      } catch (requestError) {
        setError(requestError.message)
      } finally {
        setLoading(false)
      }
    }

    fetchDoctors()
  }, [])

  if (loading) {
    return <p className="page-message">Loading doctors...</p>
  }

  if (error) {
    return <p className="page-message error-message">Error: {error}</p>
  }

  return (
    <div className="content-page">
      <section className="page-intro">
        <p className="eyebrow">Our specialists</p>
        <h1>Meet your care team.</h1>
        <p>Choose a doctor by specialty and take the next step toward feeling your best.</p>
      </section>
      <section className="doctor-grid" aria-label="Doctors">
        {data.map((doctor) => (
          <article className="doctor-card" key={doctor._id || doctor.id}>
            <div className="doctor-avatar">{doctor.name.split(' ').slice(1, 3).map((part) => part[0]).join('')}</div>
            <p className="eyebrow">{doctor.specialisation}</p>
            <h2>{doctor.name}</h2>
            <p>Availability: {doctor.available ? 'Available' : 'Unavailable'}</p>
            <Link className="secondary-button" to="/booking">Book with doctor</Link>
          </article>
        ))}
      </section>
    </div>
  )
}

export default DoctorsPage
