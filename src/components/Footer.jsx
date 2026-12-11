import { Link } from 'react-router-dom'
import logo from '../assets/robert_trust_logo.webp'
import './Footer.css'

// Placeholder: replace with the Trust's Instagram profile URL
const INSTAGRAM_URL = 'https://www.instagram.com/shalini_robert_/?hl=en'

function Footer() {
  return (
    <footer className="footer">
      <span className="footer-crest" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M12 20.5s-7.5-4.6-9.5-9.2C1 8.3 3.2 4.5 6.9 4.5c2.1 0 3.6 1.2 5.1 3 1.5-1.8 3-3 5.1-3 3.7 0 5.9 3.8 4.4 7.3C19.5 16.4 12 20.5 12 20.5z" />
        </svg>
      </span>
      <div className="container footer-inner">
        <div>
          <div className="footer-brand">
            <img src={logo} alt="The Roberts Charitable Trust" />
            <h3>The Roberts Charitable Trust</h3>
          </div>
          <p>Expanding the love boundaries through care, education, and opportunity for children.</p>
          <p className="footer-motto">No sympathy. Just humanity.</p>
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
          <ul className="footer-contact">
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M4 7l8 6 8-6" /></svg>
              <a href="mailto:therobertscharitabletrust@gmail.com">therobertscharitabletrust@gmail.com</a>
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z" /></svg>
              <a href="tel:+917358800294">+91 73588 00294</a>
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
              <address>
                A Block, Plot No. 206,<br />
                Ideal Home Colony,<br />
                Koodamakkam Village,<br />
                Poonamallee, Chennai - 600 124
              </address>
            </li>
          </ul>
        </div>
      </div>
      <div className="container">
        <p className="footer-bottom">© {new Date().getFullYear()} The Roberts Charitable Trust. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
