import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import SmartImage from '../components/SmartImage.jsx'
import school from '../assets/initiatives/school.webp'
import family from '../assets/initiatives/family.webp'
import women from '../assets/initiatives/women.webp'
import smallshop from '../assets/initiatives/smallshop.webp'
import care from '../assets/initiatives/care.webp'
import talentsport from '../assets/initiatives/talentsport.webp'

const keyAreas = [
  {
    tone: 'sky',
    image: school,
    title: 'Education – Building brighter futures',
    stat: { value: '10+', label: 'students sponsored' },
    paragraphs: [
      'We believe that every child deserves the opportunity to dream, learn and build a future without financial circumstances becoming a barrier.',
      'Through our education sponsorship initiatives, we support students with their fees, educational needs and strive to provide consistent assistance throughout their academic journey.',
      'Currently, we sponsor the education of more than 10 students.',
    ],
  },
  {
    tone: 'warm',
    image: family,
    title: 'Family and individual support',
    stat: { value: '100+', label: 'families reached' },
    paragraphs: [
      'Sometimes, a little financial assistance at the right time can make an enormous difference to a family.',
      'We extend financial and essential support to families going through difficult circumstances. Our aim is to understand individual needs and offer help while preserving their dignity.',
      'So far, we have reached more than 100 families through our initiatives.',
    ],
  },
  {
    tone: 'sky',
    image: women,
    title: "Women and girls' welfare",
    paragraphs: [
      'We believe every woman and girl deserves access to basic necessities, opportunities and an environment where she feels respected.',
      "Our efforts include providing essential hygiene products, supporting girls' education and encouraging young women to pursue their aspirations.",
    ],
  },
  {
    tone: 'warm',
    image: smallshop,
    title: 'Supporting small livelihoods',
    paragraphs: [
      'We believe in supporting people who work hard every day to make a living.',
      'From encouraging local vendors to extending support to small businesses, we want to help people continue their livelihoods and recognise the dignity of every profession.',
    ],
  },
  {
    tone: 'sky',
    image: care,
    title: 'Care, companionship and human connection',
    paragraphs: [
      'We believe that not everything has to be given in the form of money or material assistance.',
      'Sometimes, what people need most is time, a conversation, a hug or someone who genuinely listens.',
      'Through visits to elderly homes and interactions with individuals from different walks of life, we hope to create meaningful connections and make people feel remembered.',
    ],
  },
  {
    tone: 'warm',
    image: talentsport,
    title: 'Sports and young talent',
    paragraphs: [
      'We believe that every dream deserves a chance.',
      'We extend support to young athletes who need assistance with sports essentials and equipment, encouraging them to continue pursuing their passion despite financial challenges.',
    ],
  },
]

function Initiatives() {
  const threadRef = useRef(null)
  const [curve, setCurve] = useState({ d: '', w: 0, h: 0 })

  useLayoutEffect(() => {
    const list = threadRef.current
    if (!list) return

    function draw() {
      const box = list.getBoundingClientRect()
      const pts = [...list.querySelectorAll('.kind-knot')].map((k) => {
        const r = k.getBoundingClientRect()
        return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top }
      })
      if (pts.length < 2) return
      const amp = box.width > 860 ? 60 : 16
      let d = `M ${pts[0].x} ${pts[0].y}`
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i]
        const b = pts[i + 1]
        const dy = b.y - a.y
        const side = i % 2 === 0 ? 1 : -1
        d += ` C ${a.x + side * amp} ${a.y + dy / 3}, ${b.x + side * amp} ${b.y - dy / 3}, ${b.x} ${b.y}`
      }
      setCurve({ d, w: box.width, h: box.height })
    }

    draw()
    const ro = new ResizeObserver(draw)
    ro.observe(list)
    return () => ro.disconnect()
  }, [])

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
          <ol className="kind-thread" ref={threadRef}>
            {curve.d && (
              <svg
                className="kind-curve"
                width={curve.w}
                height={curve.h}
                viewBox={`0 0 ${curve.w} ${curve.h}`}
                aria-hidden="true"
              >
                <path d={curve.d} />
              </svg>
            )}
            {keyAreas.map((area, i) => {
              const [lead, ...rest] = area.paragraphs
              return (
                <li key={area.title} className={`kind-chapter kind-chapter--${area.tone}`}>
                  <span className="kind-knot" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M12 20.5s-7.5-4.6-9.5-9.2C1 8.3 3.2 4.5 6.9 4.5c2.1 0 3.6 1.2 5.1 3 1.5-1.8 3-3 5.1-3 3.7 0 5.9 3.8 4.4 7.3C19.5 16.4 12 20.5 12 20.5z" />
                    </svg>
                  </span>

                  <div className="kind-visual" aria-hidden="true">
                    <span className="kind-number">{String(i + 1).padStart(2, '0')}</span>
                    <div className="kind-blob">
                      <div className="kind-photo">
                        <SmartImage src={area.image} alt="" />
                      </div>
                    </div>
                    {area.stat && (
                      <div className="kind-stat">
                        <strong>{area.stat.value}</strong>
                        <span>{area.stat.label}</span>
                      </div>
                    )}
                  </div>

                  <div className="kind-text">
                    <h3 className="kind-title">{area.title}</h3>
                    <p className="kind-lead">{lead}</p>
                    {rest.map((text, j) => (
                      <p key={j} className="kind-copy">{text}</p>
                    ))}
                  </div>
                </li>
              )
            })}
          </ol>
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
