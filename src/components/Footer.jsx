import { Link } from 'react-router-dom'
import logo from '../assets/robert_trust_logo.jpeg'
import './Footer.css'

// Placeholder: replace with the Trust's Instagram profile URL
const INSTAGRAM_URL = 'https://www.instagram.com/shalini_robert_/?hl=en'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <div className="footer-brand">
            <img src={logo} alt="The Roberts Charitable Trust" />
            <h3>The Roberts Charitable Trust</h3>
          </div>
          <p>Expanding the love boundaries through care, education, and opportunity for children.</p>
          <div className="footer-social">
            <a href={INSTAGRAM_URL} className="footer-social-link" aria-label="Follow us on Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" className="footer-social-dot" />
              </svg>
            </a>
          </div>
        </div>
        <div>
          <h4>Links</h4>
          <ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/initiatives">Initiatives</Link></li>
            <li><Link to="/impact">Impact</Link></li>
            <li><Link to="/volunteer">Volunteer</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <p>Email : therobertscharitabletrust@gmail.com</p>
          <p>Phone : +91 73588 00294</p>
          <p>Address :</p>
          <p>A Block, Plot No. 206,</p>
          <p>Ideal Home Colony,</p>
          <p>Koodamakkam Village,</p>
          <p>Poonamallee, Chennai - 600 124</p>
        </div>
      </div>
      <p className="footer-bottom">© {new Date().getFullYear()} The Roberts Charitable Trust. All rights reserved.</p>
    </footer>
  )
}

export default Footer
