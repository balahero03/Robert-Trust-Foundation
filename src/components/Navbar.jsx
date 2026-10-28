import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../assets/robert_trust_logo.jpeg'
import './Navbar.css'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/initiatives', label: 'Initiatives' },
  { to: '/impact', label: 'Impact' },
  { to: '/recognition', label: 'Recognition' },
  { to: '/volunteer', label: 'Volunteer' },
  { to: '/contact', label: 'Contact' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`navbar ${open ? 'is-open' : ''}`}>
      <div className="container navbar-inner">
        <NavLink to="/" className="navbar-logo" onClick={close}>
          <img src={logo} alt="The Roberts Charitable Trust" />
          <span className="navbar-logo-text">
            The Roberts<em> Charitable Trust</em>
          </span>
        </NavLink>
        <button
          type="button"
          className="navbar-toggle"
          aria-expanded={open}
          aria-controls="primary-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="navbar-toggle-bar" />
          <span className="navbar-toggle-bar" />
          <span className="navbar-toggle-bar" />
        </button>
        <div id="primary-menu" className="navbar-menu">
          <nav className="navbar-links">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'} onClick={close}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <a href="#donate" className="btn btn-primary navbar-cta" onClick={close}>Donate</a>
        </div>
      </div>
    </header>
  )
}

export default Navbar
