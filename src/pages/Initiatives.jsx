import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const keyAreas = [
  {
    tone: 'sky',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle className="icon-warm" cx="12" cy="5.5" r="2.2" />
        <path d="M2 7A2.5 2.5 0 0 1 4.5 4.5H10a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4.5A2.5 2.5 0 0 1 2 15z" />
        <path d="M22 7a2.5 2.5 0 0 0-2.5-2.5H14a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h5.5A2.5 2.5 0 0 0 22 15z" />
      </svg>
    ),
    title: 'Education – Building brighter futures',
    paragraphs: [
      'We believe that every child deserves the opportunity to dream, learn and build a future without financial circumstances becoming a barrier.',
      'Through our education sponsorship initiatives, we support students with their fees, educational needs and strive to provide consistent assistance throughout their academic journey.',
      'Currently, we sponsor the education of more than 10 students.',
    ],
  },
  {
    tone: 'warm',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path className="icon-warm" d="M12 17s-3.5-2.2-3.5-4.4a2 2 0 0 1 3.5-1.2 2 2 0 0 1 3.5 1.2C15.5 14.8 12 17 12 17z" />
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5.5 9.5V19a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5V9.5" />
        <path d="M12 16.8s-3.2-2-3.2-4.1a1.8 1.8 0 0 1 3.2-1.1 1.8 1.8 0 0 1 3.2 1.1c0 2.1-3.2 4.1-3.2 4.1z" />
      </svg>
    ),
    title: 'Family and individual support',
    paragraphs: [
      'Sometimes, a little financial assistance at the right time can make an enormous difference to a family.',
      'We extend financial and essential support to families going through difficult circumstances. Our aim is to understand individual needs and offer help while preserving their dignity.',
      'So far, we have reached more than 100 families through our initiatives.',
    ],
  },
  {
    tone: 'sky',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path className="icon-warm" d="M12 15.5c2.2-3 2.5-6.5 0-10-2.5 3.5-2.2 7 0 10z" />
        <path d="M12 19c3.5-2 5.5-5 5.5-8.5C15 11.2 13.4 13 12 15.5 10.6 13 9 11.2 6.5 10.5 6.5 14 8.5 17 12 19z" />
        <path d="M12 15.5c2.2-3 2.5-6.5 0-10-2.5 3.5-2.2 7 0 10z" />
        <path d="M4.5 13.5c.8 3.2 3.5 5.2 7.5 5.5 4-.3 6.7-2.3 7.5-5.5" />
      </svg>
    ),
    title: "Women and girls' welfare",
    paragraphs: [
      'We believe every woman and girl deserves access to basic necessities, opportunities and an environment where she feels respected.',
      "Our efforts include providing essential hygiene products, supporting girls' education and encouraging young women to pursue their aspirations.",
    ],
  },
  {
    tone: 'warm',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path className="icon-warm" d="M3.5 9.5 5 4.5h14l1.5 5z" />
        <path d="M3.5 9.5 5 4.5h14l1.5 5" />
        <path d="M3.5 9.5a2.1 2.1 0 0 0 4.2 0 2.1 2.1 0 0 0 4.3 0 2.1 2.1 0 0 0 4.3 0 2.1 2.1 0 0 0 4.2 0" />
        <path d="M5 11.5V20h14v-8.5" />
        <path d="M9.5 20v-5h5v5" />
      </svg>
    ),
    title: 'Supporting small livelihoods',
    paragraphs: [
      'We believe in supporting people who work hard every day to make a living.',
      'From encouraging local vendors to extending support to small businesses, we want to help people continue their livelihoods and recognise the dignity of every profession.',
    ],
  },
  {
    tone: 'sky',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path className="icon-warm" d="M12 20.2s-7.2-4.5-9-8.8C1.6 8 3.8 4.5 7.3 4.5c2 0 3.5 1.1 4.7 2.8 1.2-1.7 2.7-2.8 4.7-2.8 3.5 0 5.7 3.5 4.3 6.9-1.8 4.3-9 8.8-9 8.8z" />
        <path d="M12 20.2s-7.2-4.5-9-8.8C1.6 8 3.8 4.5 7.3 4.5c2 0 3.5 1.1 4.7 2.8 1.2-1.7 2.7-2.8 4.7-2.8 3.5 0 5.7 3.5 4.3 6.9-1.8 4.3-9 8.8-9 8.8z" />
        <path d="M8.5 11.5c1 1.4 2.2 2.1 3.5 2.1s2.5-.7 3.5-2.1" />
      </svg>
    ),
    title: 'Care, companionship and human connection',
    paragraphs: [
      'We believe that not everything has to be given in the form of money or material assistance.',
      'Sometimes, what people need most is time, a conversation, a hug or someone who genuinely listens.',
      'Through visits to elderly homes and interactions with individuals from different walks of life, we hope to create meaningful connections and make people feel remembered.',
    ],
  },
  {
    tone: 'warm',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path className="icon-warm" d="M7.5 4h9v5.5a4.5 4.5 0 0 1-9 0V4z" />
        <path d="M7.5 4h9v5.5a4.5 4.5 0 0 1-9 0V4z" />
        <path d="M7.5 6H4.5a2 2 0 0 0-2 2v.5a3 3 0 0 0 3 3h2" />
        <path d="M16.5 6h3a2 2 0 0 1 2 2v.5a3 3 0 0 1-3 3h-2" />
        <path d="M12 14v5" />
        <path d="M8 20h8" />
      </svg>
    ),
    title: 'Sports and young talent',
    paragraphs: [
      'We believe that every dream deserves a chance.',
      'We extend support to young athletes who need assistance with sports essentials and equipment, encouraging them to continue pursuing their passion despite financial challenges.',
    ],
  },
]

function Initiatives() {
  const trackRef = useRef(null)
  const [stopCount, setStopCount] = useState(4)
  const [activeStop, setActiveStop] = useState(0)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    function measure() {
      const firstCard = track.firstElementChild
      if (!firstCard) return
      const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || '0')
      const step = firstCard.getBoundingClientRect().width + gap
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth)
      const stops = step > 0 ? Math.max(1, Math.round(maxScroll / step) + 1) : 1
      setStopCount(stops)
      setActiveStop(maxScroll <= 1 ? 0 : Math.min(stops - 1, Math.round(track.scrollLeft / step)))
    }

    measure()
    track.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      track.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
    }
  }, [])

  function goToStop(index) {
    const track = trackRef.current
    if (!track) return
    const firstCard = track.firstElementChild
    if (!firstCard) return
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || '0')
    const step = firstCard.getBoundingClientRect().width + gap
    const wrapped = ((index % stopCount) + stopCount) % stopCount
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({
      left: wrapped * step,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  function handleKeyDown(e) {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goToStop(activeStop + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goToStop(activeStop - 1)
    }
  }

  return (
    <>
      <section className="page-hero initiatives-hero">
        <div className="container">
          <p className="section-label">Our initiatives</p>
          <h1>Small actions. Meaningful differences.</h1>
          <p>
            Our initiatives are rooted in understanding what people genuinely need rather than simply
            deciding what we want to give.
          </p>
          <p>We believe in offering support that is thoughtful, respectful and meaningful.</p>
          <span className="page-hero-accent" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="section-label">What We Do</p>
            <h2 className="section-title">Our key areas of work</h2>
          </div>
          <div
            className="care-carousel"
            role="region"
            aria-roledescription="carousel"
            aria-label="Our key areas of work"
            onKeyDown={handleKeyDown}
          >
            <div className="care-track" ref={trackRef}>
              {keyAreas.map((area) => (
                <article key={area.title} className={`care-card care-card--${area.tone}`}>
                  <div className="care-card-canopy">
                    <div className="care-medallion">{area.icon}</div>
                  </div>
                  <div className="care-card-body">
                    <h3 className="care-card-title">{area.title}</h3>
                    <div className="care-divider" aria-hidden="true">
                      <span className="care-divider-line" />
                      <svg viewBox="0 0 24 24">
                        <path d="M12 20.5s-7.5-4.6-9.5-9.2C1 8.3 3.2 4.5 6.9 4.5c2.1 0 3.6 1.2 5.1 3 1.5-1.8 3-3 5.1-3 3.7 0 5.9 3.8 4.4 7.3C19.5 16.4 12 20.5 12 20.5z" />
                      </svg>
                    </div>
                    <div className="care-card-copy">
                      {area.paragraphs.map((text, j) => (
                        <p key={j}>{text}</p>
                      ))}
                    </div>
                    <svg className="care-card-heart" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 20.5s-7.5-4.6-9.5-9.2C1 8.3 3.2 4.5 6.9 4.5c2.1 0 3.6 1.2 5.1 3 1.5-1.8 3-3 5.1-3 3.7 0 5.9 3.8 4.4 7.3C19.5 16.4 12 20.5 12 20.5z" />
                    </svg>
                  </div>
                </article>
              ))}
            </div>

            {stopCount > 1 && (
              <div className="care-controls">
                <button
                  type="button"
                  className="care-arrow"
                  onClick={() => goToStop(activeStop - 1)}
                  aria-label="Previous area of work"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>
                <div className="care-dots">
                  {Array.from({ length: stopCount }, (_, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`care-dot ${i === activeStop ? 'is-active' : ''}`}
                      onClick={() => goToStop(i)}
                      aria-label={`View slide ${i + 1} of ${stopCount}`}
                      aria-current={i === activeStop ? 'true' : undefined}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="care-arrow"
                  onClick={() => goToStop(activeStop + 1)}
                  aria-label="Next area of work"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>Help us write the next story</h2>
              <p>Every contribution brings another family closer to a safe, dignified, and hopeful future.</p>
            </div>
            <div className="cta-actions">
              <a href="#donate" className="btn btn-primary">Donate</a>
              <Link to="/volunteer" className="btn btn-outline">Volunteer</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Initiatives
