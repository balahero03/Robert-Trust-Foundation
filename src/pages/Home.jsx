import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import donateIcon from '../assets/icons/donate.png'
import volunteerIcon from '../assets/icons/volunteer.png'
import partnerIcon from '../assets/icons/partner.png'
import spreadIcon from '../assets/icons/spread-the-word.png'

const highlights = [
  { icon: donateIcon, title: 'Donate' },
  { icon: volunteerIcon, title: 'Volunteer' },
  { icon: partnerIcon, title: 'Partner' },
  { icon: spreadIcon, title: 'Spread the Word' },
]

function Home() {
  // Let the hero fill exactly the viewport below the (sticky) navbar on any device
  useEffect(() => {
    const nav = document.querySelector('.navbar')
    if (!nav) return undefined
    const root = document.documentElement
    const update = () => root.style.setProperty('--nav-h', `${nav.offsetHeight}px`)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(nav)
    return () => {
      ro.disconnect()
      root.style.removeProperty('--nav-h')
    }
  }, [])

  return (
    <>
      <section className="hero">
        <video className="hero-video" autoPlay muted loop playsInline preload="auto">
          <source src="/media/hero-video.webm" type="video/webm" />
          <source src="/media/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay" aria-hidden="true" />
        <div className="container hero-content">
          <p className="section-label hero-label">The Roberts Charitable Trust</p>
          <h1 className="hero-title">
            <span className="hero-title-part part-1">A little more love.</span>{' '}
            <span className="hero-title-part part-2">A little less loneliness.</span>
          </h1>
          <p className="hero-text">
            Making the world a little kinder, one person at a time.We believe that kindness is not measured by how much we give, but by how much love, dignity and respect we bring into someone's life.
          </p>
          <div className="hero-actions">
            <a href="#donate" className="btn btn-primary">Donate</a>
            <Link to="/about" className="btn btn-outline-light">Learn More</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="section-label">Our Vision</p>
          <h2 className="section-title">Expanding the love boundaries</h2>
          <p className="section-text">
            To create a kinder and more compassionate society where every individual feels valued, supported and included, irrespective of their circumstances.
          </p>
          <Link to="/about" className="btn btn-primary" style={{ marginTop: 24 }}>Know More About Us</Link>          
        </div> 
      </section>

      <section className="section get-involved">
        <div className="container">
          <p className="section-label">Get Involved</p>
          <h2 className="section-title">You can help us</h2>
          <div className="badge-grid">
            {highlights.map((h) => (
              <div key={h.title} className="badge">
                <div className="badge-circle">
                  <span className="badge-mark" style={{ WebkitMaskImage: `url(${h.icon})`, maskImage: `url(${h.icon})` }} />
                </div>
                <h3 className="badge-label">{h.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
