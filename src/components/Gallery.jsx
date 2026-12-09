import { useCallback, useEffect, useRef, useState } from 'react'
import './Gallery.css'

// Compressed copies live in /public/media/gallery: gNN-sm.webp for the grid, gNN.webp for the viewer
const photos = [
  { id: 'g01', w: 405, h: 720, alt: 'A little girl kissing a volunteer on the cheek' },
  { id: 'g02', w: 405, h: 720, alt: 'A volunteer standing with two young girls at their home' },
  { id: 'g03', w: 720, h: 409, alt: 'A volunteer visiting a family, with a woman resting in bed at home' },
  { id: 'g04', w: 405, h: 720, alt: 'A volunteer kneeling to hug a small boy' },
  { id: 'g05', w: 405, h: 720, alt: 'A volunteer laughing with a young man' },
  { id: 'g06', w: 405, h: 720, alt: 'A volunteer holding a child at a community gathering' },
  { id: 'g07', w: 405, h: 720, alt: 'An elderly woman kissing a volunteer on the cheek' },
  { id: 'g08', w: 720, h: 395, alt: 'A volunteer and an elderly woman smiling together' },
  { id: 'g09', w: 405, h: 720, alt: 'A smiling volunteer with a girl resting on her shoulders' },
  { id: 'g10', w: 413, h: 720, alt: 'A volunteer greeting a schoolchild and her grandmother' },
  { id: 'g11', w: 405, h: 720, alt: 'Volunteers spending time with a family at home' },
  { id: 'g12', w: 405, h: 720, alt: 'Two girls hugging a volunteer in a classroom' },
  { id: 'g13', w: 405, h: 720, alt: 'A volunteer talking with a little girl in her chair' },
  { id: 'g14', w: 405, h: 720, alt: 'A volunteer with a child resting in her lap' },
  { id: 'g15', w: 405, h: 720, alt: 'A volunteer sitting with an elderly woman outdoors' },
  { id: 'g16', w: 405, h: 720, alt: 'A volunteer serving a meal to schoolchildren' },
  { id: 'g17', w: 405, h: 720, alt: 'A volunteer standing with a group of women at their home' },
  { id: 'g18', w: 405, h: 720, alt: 'A volunteer sharing a moment with a young girl outdoors' },
  { id: 'g19', w: 405, h: 720, alt: 'A woman hugging a volunteer as they sit together' },
  { id: 'g20', w: 405, h: 720, alt: 'A volunteer laughing with a woman in a small shop' },
  { id: 'g21', w: 720, h: 385, alt: 'An elderly woman kissing a volunteer on the cheek in the evening' },
]

const src = (id, small) => `/media/gallery/${id}${small ? '-sm' : ''}.webp`

function Gallery() {
  const [open, setOpen] = useState(null) // index of the photo in the viewer
  const [progress, setProgress] = useState(0)
  const trackRef = useRef(null)
  const closeRef = useRef(null)
  const lastFocus = useRef(null)
  const pausedRef = useRef(false)
  const openRef = useRef(false)
  openRef.current = open !== null

  // Circular queue: the photos are rendered three times and the view is kept on the
  // middle copy, jumping by one full set whenever it drifts into the outer copies.
  const geometry = useCallback(() => {
    const track = trackRef.current
    const items = track ? track.children : []
    if (!track || items.length < photos.length * 2) return null
    const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0
    const base = items[0].offsetLeft
    const set = items[photos.length].offsetLeft - base
    return { track, items, pad, base, set }
  }, [])

  useEffect(() => {
    const g = geometry()
    if (!g) return undefined
    const { track } = g
    track.scrollLeft = g.set

    let settle
    function recenter() {
      const geo = geometry()
      if (!geo) return
      if (track.scrollLeft < geo.set * 0.5) track.scrollLeft += geo.set
      else if (track.scrollLeft >= geo.set * 1.5) track.scrollLeft -= geo.set
    }
    function onScroll() {
      const geo = geometry()
      if (geo) {
        const p = (((track.scrollLeft - geo.set) % geo.set) + geo.set) % geo.set
        setProgress(p / geo.set)
      }
      clearTimeout(settle)
      settle = setTimeout(recenter, 160)
    }
    function onResize() {
      const geo = geometry()
      if (geo) track.scrollLeft = geo.set + ((((track.scrollLeft - geo.set) % geo.set) + geo.set) % geo.set)
    }
    onScroll()
    track.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      clearTimeout(settle)
      track.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [geometry])

  // Move to the next (dir = 1) or previous (dir = -1) photo
  const slide = useCallback(
    (dir) => {
      const g = geometry()
      if (!g) return
      const { track, items, base } = g
      const x = track.scrollLeft
      let target = null
      if (dir > 0) {
        for (const li of items) {
          const t = li.offsetLeft - base
          if (t > x + 2) { target = t; break }
        }
      } else {
        for (let i = items.length - 1; i >= 0; i--) {
          const t = items[i].offsetLeft - base
          if (t < x - 2) { target = t; break }
        }
      }
      if (target === null) return
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      track.scrollTo({ left: target, behavior: reduce ? 'auto' : 'smooth' })
    },
    [geometry],
  )

  // Gentle autoplay, paused on hover, touch, keyboard focus, open viewer or when off screen
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const track = trackRef.current
    if (!track) return undefined
    let inView = false
    const io = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting }, { threshold: 0.3 })
    io.observe(track)
    const id = setInterval(() => {
      if (inView && !pausedRef.current && !openRef.current && !document.hidden) slide(1)
    }, 3500)
    return () => {
      clearInterval(id)
      io.disconnect()
    }
  }, [slide])

  const pause = () => { pausedRef.current = true }
  const resume = () => { pausedRef.current = false }

  function onTrackKey(e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); slide(1) }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); slide(-1) }
  }

  const step = useCallback(
    (dir) => setOpen((i) => (i === null ? i : (i + dir + photos.length) % photos.length)),
    [],
  )

  function openAt(i, e) {
    lastFocus.current = e.currentTarget
    setOpen(i)
  }

  function close() {
    setOpen(null)
    lastFocus.current?.focus()
  }

  useEffect(() => {
    if (open === null) return undefined
    closeRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function onKey(e) {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') step(1)
      else if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, step])

  const current = open === null ? null : photos[open]

  return (
    <section className="section gallery">
      <div className="container">
        <div className="gallery-head">
          <div>
            <p className="section-label">Gallery</p>
            <h2 className="section-title">Moments that matter</h2>
            <p className="section-text">One person, one family, one act of kindness at a time.</p>
          </div>
          <div className="gallery-arrows">
            <button type="button" className="gallery-arrow" onClick={() => slide(-1)} aria-label="Previous photo">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
            </button>
            <button type="button" className="gallery-arrow" onClick={() => slide(1)} aria-label="Next photo">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
            </button>
          </div>
        </div>
      </div>

      <ul
        className="gallery-track"
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Photo gallery"
        tabIndex={0}
        onKeyDown={onTrackKey}
        onMouseEnter={pause}
        onMouseLeave={resume}
        onTouchStart={pause}
        onTouchEnd={resume}
        onFocus={pause}
        onBlur={resume}
      >
        {[0, 1, 2].map((copy) =>
          photos.map((p, i) => (
            <li key={`${copy}-${p.id}`} style={{ '--ratio': p.w / p.h }} aria-hidden={copy !== 1 || undefined}>
              <button
                type="button"
                className="gallery-item"
                onClick={(e) => openAt(i, e)}
                tabIndex={copy === 1 ? 0 : -1}
              >
                <img
                  src={src(p.id, true)}
                  alt={copy === 1 ? p.alt : ''}
                  width={p.w}
                  height={p.h}
                  loading="lazy"
                  decoding="async"
                />
              </button>
            </li>
          )),
        )}
      </ul>

      <div className="container">
        <div className="gallery-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${(progress * (photos.length - 1) + 1) / photos.length})` }} />
        </div>
      </div>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={close}>
          <button ref={closeRef} type="button" className="lightbox-btn lightbox-close" onClick={close} aria-label="Close">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
          <button
            type="button"
            className="lightbox-btn lightbox-prev"
            onClick={(e) => { e.stopPropagation(); step(-1) }}
            aria-label="Previous photo"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <figure className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
            <img key={current.id} src={src(current.id)} alt={current.alt} />
            <figcaption>{open + 1} / {photos.length}</figcaption>
          </figure>
          <button
            type="button"
            className="lightbox-btn lightbox-next"
            onClick={(e) => { e.stopPropagation(); step(1) }}
            aria-label="Next photo"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        </div>
      )}
    </section>
  )
}

export default Gallery
