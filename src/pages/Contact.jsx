import { useFormSubmit } from '../hooks/useFormSubmit.js'
import FormStatus, { SubmitButton } from '../components/FormStatus.jsx'

// Approximate position of Koodamakkam, Poonamallee. Replace with the exact spot:
// on openstreetmap.org right-click the building > "Show address" to copy lat/lon.
const MAP = { lat: 13.0425, lon: 80.1 }

function Contact() {
  const { status, handleSubmit } = useFormSubmit()

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="section-label">Get In Touch</p>
          <h1>Contact Us</h1>
          <p>We'd love to hear from you. Reach out with questions, ideas, or support.</p>
          <span className="page-hero-accent" />
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <form className="form-card" onSubmit={handleSubmit} aria-busy={status === 'submitting'}>
            <input type="hidden" name="form" value="contact" />
            <label>
              Full Name
              <input type="text" name="name" placeholder="Your name" required />
            </label>
            <label>
              Email
              <input type="email" name="email" placeholder="you@example.com" required />
            </label>
            <label>
              Message
              <textarea name="message" rows="5" placeholder="Your message" required />
            </label>
            <FormStatus status={status} successText="Thank you for reaching out! We'll get back to you soon." />
            <SubmitButton status={status}>Send Message</SubmitButton>
          </form>

          <div className="contact-info">
            <div className="card">
              <div className="card-icon">📍</div>
              <h3>Address</h3>
              <p>A Block, Plot No. 206,</p>
              <p>Ideal Home Colony,</p>
              <p>Koodamakkam Village,</p>
              <p>Poonamallee, Chennai - 600 124</p>
            </div>
            <div className="card">
              <div className="card-icon">✉️</div>
              <h3>Email & Phone</h3>
              <p>therobertscharitabletrust@gmail.com</p>
              <p>+91 73588 00294</p>
            </div>
            <div className="map-embed">
              <iframe
                title="Map showing The Roberts Charitable Trust, Koodamakkam, Poonamallee, Chennai"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${MAP.lon - 0.01}%2C${MAP.lat - 0.006}%2C${MAP.lon + 0.01}%2C${MAP.lat + 0.006}&layer=mapnik&marker=${MAP.lat}%2C${MAP.lon}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href={`https://www.openstreetmap.org/?mlat=${MAP.lat}&mlon=${MAP.lon}#map=16/${MAP.lat}/${MAP.lon}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                View larger map
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
