import { Link, NavLink } from 'react-router-dom'

function Navigation() {
  return (
    <header className="site-header">
      <Link className="brand" to="/">
        <span className="brand-mark">+</span>
        MedCare Plus
      </Link>
      <nav aria-label="Main navigation">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/doctors">Doctors</NavLink>
        <NavLink className="nav-cta" to="/booking">Book appointment</NavLink>
      </nav>
    </header>
  )
}

export default Navigation
