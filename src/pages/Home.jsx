import { useEffect, useRef, useState } from 'react'
import SmartImage from '../components/SmartImage.jsx'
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

const noteFlowers = [
  // corner flowers and leafy sprigs for the video loader
  { pos: { top: '6%', left: '5%' }, size: 70, petal: 'var(--butter-yellow)', centre: 'var(--golden-brown)', delay: 0.1 },
  { pos: { top: '18%', left: '13%' }, size: 42, petal: 'var(--pastel-blue)', centre: 'var(--butter-yellow)', delay: 0.3 },
  { pos: { top: '3%', left: '17%' }, size: 30, petal: 'var(--white)', centre: 'var(--butter-yellow)', delay: 0.45 },
  { pos: { top: '22%', left: '3%' }, kind: 'sprig', size: 64, delay: 0.2, rot: -20 },

  { pos: { top: '8%', right: '8%' }, size: 50, petal: 'var(--pastel-blue)', centre: 'var(--golden-brown)', delay: 0.35 },
  { pos: { top: '20%', right: '4%' }, size: 34, petal: 'var(--butter-yellow)', centre: 'var(--dark-navy)', delay: 0.55 },
  { pos: { top: '4%', right: '20%' }, kind: 'sprig', size: 54, delay: 0.4, rot: 30 },

  { pos: { bottom: '7%', left: '7%' }, size: 56, petal: 'var(--pastel-blue)', centre: 'var(--butter-yellow)', delay: 0.5 },
  { pos: { bottom: '20%', left: '4%' }, size: 32, petal: 'var(--butter-yellow)', centre: 'var(--golden-brown)', delay: 0.65 },
  { pos: { bottom: '4%', left: '19%' }, kind: 'sprig', size: 60, delay: 0.6, rot: 15 },

  { pos: { bottom: '6%', right: '5%' }, size: 76, petal: 'var(--butter-yellow)', centre: 'var(--golden-brown)', delay: 0.25 },
  { pos: { bottom: '22%', right: '12%' }, size: 40, petal: 'var(--white)', centre: 'var(--butter-yellow)', delay: 0.5 },
  { pos: { bottom: '5%', right: '18%' }, size: 34, petal: 'var(--pastel-blue)', centre: 'var(--dark-navy)', delay: 0.7 },
  { pos: { bottom: '24%', right: '3%' }, kind: 'sprig', size: 58, delay: 0.45, rot: -35 },
]

// Module-level so the intro loader plays once per page load, not on every visit to Home
let loaderPlayed = false

function Home() {
  const videoRef = useRef(null)
  const [loader, setLoader] = useState(loaderPlayed ? 'gone' : 'show') // 'show' | 'leaving' | 'gone'

  // Show the loader until the hero video can play, then lift it away
  useEffect(() => {
    if (loaderPlayed) return undefined
    const video = videoRef.current
    if (!video) return undefined
    if (video.readyState >= 3) {
      loaderPlayed = true
      setLoader('gone')
      return undefined
    }
    const shownAt = Date.now()
    let timer
    function reveal() {
      const wait = Math.max(0, 1400 - (Date.now() - shownAt))
      clearTimeout(timer)
      timer = setTimeout(() => {
        setLoader((s) => (s === 'show' ? 'leaving' : s))
        timer = setTimeout(() => {
          loaderPlayed = true
          setLoader('gone')
        }, 900)
      }, wait)
    }
    const fallback = setTimeout(reveal, 9000)
    video.addEventListener('canplay', reveal, { once: true })
    video.addEventListener('error', reveal, { once: true })
    return () => {
      clearTimeout(timer)
      clearTimeout(fallback)
      video.removeEventListener('canplay', reveal)
      video.removeEventListener('error', reveal)
    }
  }, [])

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
      <section className={`hero ${loader === 'show' ? 'is-loading' : ''}`}>
        <video ref={videoRef} className="hero-video" autoPlay muted loop playsInline preload="auto">
          <source src="/media/hero-video.webm" type="video/webm" />
          <source src="/media/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay" aria-hidden="true" />
        {loader !== 'gone' && (
          <div className={`hero-note ${loader === 'leaving' ? 'is-leaving' : ''}`} role="status">
            <span className="note-blob note-blob--blue" aria-hidden="true" />
            <span className="note-blob note-blob--yellow" aria-hidden="true" />
            <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
              <defs>
                <symbol id="note-flower" viewBox="-50 -50 100 100">
                  {[0, 72, 144, 216, 288].map((a) => (
                    <ellipse key={a} cx="0" cy="-25" rx="14" ry="23" transform={`rotate(${a})`} className="nf-petal" />
                  ))}
                  <circle r="12" className="nf-centre" />
                </symbol>
                <symbol id="note-sprig" viewBox="0 0 60 100">
                  <path d="M30 98C30 70 28 40 32 4" className="ns-stem" />
                  <path d="M31 70C18 66 10 56 10 46c12 2 20 10 21 24z" className="ns-leaf" />
                  <path d="M31 52c13-4 20-14 20-24-12 2-19 10-20 24z" className="ns-leaf" />
                  <path d="M32 30C21 27 15 19 15 11c10 1 16 8 17 19z" className="ns-leaf" />
                </symbol>
              </defs>
            </svg>
            {noteFlowers.map((f, i) => (
              <span
                key={i}
                className={`note-deco ${f.kind === 'sprig' ? 'note-deco--sprig' : ''}`}
                style={{
                  ...f.pos,
                  '--size': `${f.size}px`,
                  '--petal': f.petal,
                  '--centre': f.centre,
                  '--delay': `${f.delay}s`,
                  '--rot': `${f.rot || 0}deg`,
                }}
                aria-hidden="true"
              >
                <svg viewBox={f.kind === 'sprig' ? '0 0 60 100' : '-50 -50 100 100'}>
                  <use href={f.kind === 'sprig' ? '#note-sprig' : '#note-flower'} />
                </svg>
              </span>
            ))}
            <svg className="hero-note-founder" viewBox="0 0 800 740" aria-hidden="true">
              <circle className="ring-disc" cx="402" cy="364" r="330" />
              <path className="ring-inner" pathLength="1" d="M123 525A322 322 0 0 1 292 61" />
              <path className="ring-main" pathLength="1" d="M237 661A340 340 0 0 1 572 70A340 340 0 0 1 572 658" />
                <g transform="translate(655 136) rotate(443)"><path className="ring-leaf ring-leaf--1" d="M0 0C6-11 22-11 30 0 22 11 6 11 0 0Z" /></g>
                <g transform="translate(725 259) rotate(397)"><path className="ring-leaf ring-leaf--2" d="M0 0C6-11 22-11 30 0 22 11 6 11 0 0Z" /></g>
                <g transform="translate(740 400) rotate(131)"><path className="ring-leaf ring-leaf--3" d="M0 0C6-11 22-11 30 0 22 11 6 11 0 0Z" /></g>
                <g transform="translate(696 534) rotate(85)"><path className="ring-leaf ring-leaf--4" d="M0 0C6-11 22-11 30 0 22 11 6 11 0 0Z" /></g>
              <image href="/media/loader-founder.webp" x="0" y="0" width="800" height="642" />
            </svg>
            <p className="hero-note-text">No sympathy. Just humanity.</p>
          </div>
        )}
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

      <section className="section vision">
        <svg className="vision-deco vision-deco--left" viewBox="0 0 200 300" aria-hidden="true">
          <circle cx="40" cy="60" r="90" className="vd-blob" />
          <circle cx="30" cy="230" r="55" className="vd-ring" />
          <path d="M20 150 C60 130 90 170 130 150" className="vd-twine" />
          <circle cx="120" cy="40" r="6" className="vd-dot" />
          <circle cx="150" cy="260" r="9" className="vd-dot" />
          <circle cx="90" cy="110" r="4" className="vd-dot" />
        </svg>
        <svg className="vision-deco vision-deco--right" viewBox="0 0 200 300" aria-hidden="true">
          <circle cx="160" cy="240" r="95" className="vd-blob" />
          <circle cx="170" cy="70" r="50" className="vd-ring" />
          <path d="M70 150 C110 170 140 130 180 150" className="vd-twine" />
          <circle cx="80" cy="260" r="6" className="vd-dot" />
          <circle cx="50" cy="40" r="9" className="vd-dot" />
          <circle cx="110" cy="190" r="4" className="vd-dot" />
        </svg>
        <div className="container vision-content">
          <p className="section-label">Our Vision</p>
          <h2 className="section-title">Expanding the love boundaries</h2>
          <p className="section-text">
            To create a kinder and more compassionate society where every individual feels valued, supported and included, irrespective of their circumstances.
          </p>
          <Link to="/about" className="btn btn-primary" style={{ marginTop: 24 }}>Know More About Us</Link>          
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
