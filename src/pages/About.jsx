import { Link } from 'react-router-dom'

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

      <section className="section story-section">
        <svg className="story-deco story-deco--left" viewBox="0 0 200 300" aria-hidden="true">
          <circle cx="40" cy="60" r="90" className="sd-blob" />
          <circle cx="30" cy="230" r="55" className="sd-ring" />
          <path d="M20 150 C60 130 90 170 130 150" className="sd-twine" />
          <circle cx="120" cy="40" r="6" className="sd-dot" />
          <circle cx="150" cy="260" r="9" className="sd-dot" />
        </svg>
        <svg className="story-deco story-deco--right" viewBox="0 0 200 300" aria-hidden="true">
          <circle cx="160" cy="240" r="95" className="sd-blob" />
          <circle cx="170" cy="70" r="50" className="sd-ring" />
          <path d="M70 150 C110 170 140 130 180 150" className="sd-twine" />
          <circle cx="80" cy="260" r="6" className="sd-dot" />
          <circle cx="50" cy="40" r="9" className="sd-dot" />
        </svg>

        <div className="container story-content">
          <header className="story-head">
            <p className="section-label">Our Story</p>
            <h2 className="section-title">Why we exist</h2>
            <span className="story-date">Founded on August 16, 2024 · In loving memory of Robert</span>
          </header>

          <div className="story-lead">
            <p>
              The Roberts Charitable Trust was founded on August 16, 2024, in loving memory of Robert, whose name and place in our founder's heart continue to inspire this journey.
            </p>
            <p>But the story of this trust goes beyond its founding date.</p>
          </div>

          <ol className="story-steps">
            <li className="story-step">
              <span className="story-step-dot" aria-hidden="true" />
              <p>It began with a deeply personal experience that changed the way our founder looked at the world and the importance of human kindness.</p>
              <p>
                Having experienced an unimaginable personal loss in the presence of people who chose to record a moment of vulnerability rather than offer compassion, our founder understood how deeply a person's actions can affect someone who is already hurting.
              </p>
            </li>
            <li className="story-step">
              <span className="story-step-dot" aria-hidden="true" />
              <p>That experience left behind a question that eventually became the foundation of this trust:</p>
              <blockquote className="story-question">
                What if, instead of making someone feel like an object of sympathy, we made them feel like a fellow human being deserving of love, dignity and respect?
              </blockquote>
            </li>
            <li className="story-step">
              <span className="story-step-dot" aria-hidden="true" />
              <p>
                The intention was never to create a space where people would be looked at with pity. It was to create a community where people could feel comfortable, accepted and supported without having to explain or justify their circumstances.
              </p>
              <p>
                What started as a small initiative of sharing sweet Pongal with people living on the streets gradually grew into something much bigger.
              </p>
            </li>
            <li className="story-step">
              <span className="story-step-dot" aria-hidden="true" />
              <p>
                Today, we sponsor the education of more than 10 students, have reached over 100 families with love and financial assistance, support small livelihoods, encourage young talent and continue to build meaningful connections with people from different walks of life.
              </p>
              <div className="story-stats">
                <div><strong>10+</strong><span>Students sponsored</span></div>
                <div><strong>100+</strong><span>Families reached</span></div>
              </div>
            </li>
          </ol>

          <div className="story-beliefs">
            <p>We believe that helping someone should never make them feel smaller.</p>
            <p>Giving should never come with an expectation.</p>
            <p>And kindness should never come at the cost of someone's dignity.</p>
          </div>

          <p className="story-close">
            The Roberts Charitable Trust is our way of choosing humanity, every single day.
          </p>

          <blockquote className="story-final">
            <span className="story-final-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 21s-7.5-4.6-9.5-9.2C1 8.3 3.2 4.5 6.9 4.5c2.1 0 3.6 1.2 5.1 3 1.5-1.8 3-3 5.1-3 3.7 0 5.9 3.8 4.4 7.3C19.5 16.4 12 21 12 21z" />
              </svg>
            </span>
            We don't want people to remember us for how much we gave. We want them to remember how we made them feel.
          </blockquote>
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
