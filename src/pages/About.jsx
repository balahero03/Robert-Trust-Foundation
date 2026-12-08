import { Link } from 'react-router-dom'
import SmartImage from '../components/SmartImage.jsx'

const values = [
  { icon: '❤️', title: 'Compassion', text: 'We lead with love and treat every child and family with dignity.' },
  { icon: '🤝', title: 'Integrity', text: 'We are transparent with every rupee and accountable to our community.' },
  { icon: '🌱', title: 'Empowerment', text: 'We build skills and confidence so children can shape their own futures.' },
  { icon: '🌍', title: 'Inclusion', text: 'We serve every child, regardless of background, faith, or circumstance.' },
]

function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="section-label">Who We Are</p>
          <h1>About Us</h1>
          <p>Learn about our mission, vision, and the story behind The Roberts Charitable Trust.</p>
          <span className="page-hero-accent" />
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <p className="section-label">Meet Our Founder</p>
            <h2 className="section-title">Every change begins with one brave heart.</h2>
            
            <p className="section-text" style={{ marginTop: 14 }}>
              I have come to understand that sometimes, the hardest part of going through a difficult time isn't just what we experience, but how the world chooses to respond to it.
            </p>
            <p className="section-text" style={{ marginTop: 14 }}>
              There are moments when people don't need sympathy, pity, or even words. They simply need someone to stand beside them, treat them with kindness, and remind them that they matter.
            </p>
            <p className="section-text" style={{ marginTop: 14 }}>
              I wanted to create something that goes beyond giving and receiving. A space where people are not defined by their circumstances, where support never comes at the cost of dignity, and where every individual is treated as a fellow human being.
            </p>
            <p className="section-text" style={{ marginTop: 14 }}>
              For me, this trust is not just about providing financial assistance or fulfilling needs. It is about showing up, sharing time, listening without judgement, offering a helping hand, and making people feel seen, valued, and loved.
            </p>
            <p className="section-text" style={{ marginTop: 14 }}>
              We may not be able to change every circumstance someone goes through, but we can change how they feel while going through it.
            </p>
            <p className="section-text" style={{ marginTop: 14 }}>
              And that is what I hope we continue to do, one person, one family, and one act of kindness at a time.
            </p>
            <strong>No sympathy. Just humanity.</strong>.  
            <p className="founder-sign">— With Love,</p>
            <p className="founder-sign">Shalini Robert, Founder</p>
          </div>
          <div className="founder-photos">
            <figure className="photo-polaroid">
              <SmartImage src="/media/image1.png" alt="Shalini Robert" loading="eager" />
            </figure>
            <figure className="photo-arch">
              <SmartImage src="/media/image2.png" alt="Shalini Robert at work" loading="eager" />
            </figure>
          </div>
        </div>
      </section>

      <section className="section section-alt mission-section">
        <svg className="mission-doodle" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path
            id="rocket-path"
            d="M -60 380 C 200 380, 260 120, 470 170 S 760 380, 900 200 S 1100 40, 1280 60"
            fill="none"
          />
          <g className="rocket">
            <g transform="scale(2) translate(-22 -14)">
              <path d="M4 14 C 10 4, 30 2, 44 14 C 30 26, 10 24, 4 14 Z" fill="var(--white)" stroke="var(--dark-navy)" strokeWidth="2" />
              <circle cx="28" cy="14" r="4.5" fill="var(--pastel-blue)" stroke="var(--dark-navy)" strokeWidth="2" />
              <path d="M10 6 L2 0 L6 9 Z M10 22 L2 28 L6 19 Z" fill="var(--golden-brown)" />
              <path className="rocket-flame" d="M4 10 L-10 14 L4 18 Z" fill="var(--butter-yellow)" />
            </g>
            <animateMotion dur="9s" repeatCount="indefinite" rotate="auto">
              <mpath href="#rocket-path" />
            </animateMotion>
          </g>
        </svg>

        <svg className="mission-deco mission-deco--left" viewBox="0 0 200 300" aria-hidden="true">
          <circle cx="40" cy="60" r="90" className="md-blob" />
          <circle cx="30" cy="230" r="55" className="md-ring" />
          <path d="M20 150 C60 130 90 170 130 150" className="md-twine" />
          <circle cx="120" cy="40" r="6" className="md-dot" />
          <circle cx="150" cy="260" r="9" className="md-dot" />
          <circle cx="90" cy="110" r="4" className="md-dot" />
        </svg>
        <svg className="mission-deco mission-deco--right" viewBox="0 0 200 300" aria-hidden="true">
          <circle cx="160" cy="240" r="95" className="md-blob" />
          <circle cx="170" cy="70" r="50" className="md-ring" />
          <path d="M70 150 C110 170 140 130 180 150" className="md-twine" />
          <circle cx="80" cy="260" r="6" className="md-dot" />
          <circle cx="50" cy="40" r="9" className="md-dot" />
          <circle cx="110" cy="190" r="4" className="md-dot" />
        </svg>

        <div className="container mission-content">
          <p className="section-label">Our Mission</p>
          <h2 className="section-title">Spreading Love, Being the Change</h2>
          <p className="section-text">
            <ul>
              <li>To support children in accessing quality education and opportunities.</li>
              <li>To extend financial and essential assistance to families facing difficulties.</li>
              <li>To encourage self-reliance by supporting individuals and small livelihoods.</li>
              <li>To promote dignity, empathy and respect for every individual.</li>
              <li>To create meaningful human connections through time, conversations and acts of kindness.</li>
              <li>To inspire more people to make kindness a part of their everyday lives.</li>
            </ul>
          </p>
            
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="section-label">What Guides Us</p>
            <h2 className="section-title">Our Core Values</h2>
          </div>
          <div className="values-line">
            <svg className="values-twine" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 8 Q 250 52, 500 30 T 1000 8" fill="none" vectorEffect="non-scaling-stroke" />
            </svg>
            {values.map((v, i) => (
              <div key={v.title} className="value-hang" style={{ '--i': i }}>
                <div className="value-tag">
                  <span className="value-stamp">{v.icon}</span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>Be part of our story</h2>
              <p>Join hands with us as a volunteer or supporter and help a child dream bigger.</p>
            </div>
            <div className="cta-actions">
              <Link to="/volunteer" className="btn btn-primary">Volunteer With Us</Link>
              <Link to="/initiatives" className="btn btn-outline">Our Initiatives</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default About
