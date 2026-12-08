import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './DonatePopup.css'

// Opens whenever any link to "#donate" is clicked, until online donations go live.
function DonatePopup() {
  const [open, setOpen] = useState(false)
  const closeRef = useRef(null)
  const lastFocus = useRef(null)

  useEffect(() => {
    function onClick(e) {
      const link = e.target.closest?.('a[href="#donate"]')
      if (!link) return
      e.preventDefault()
      lastFocus.current = link
      setOpen(true)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      lastFocus.current?.focus?.()
    }
  }, [open])

  if (!open) return null

  return (
    <div className="donate-backdrop" onClick={() => setOpen(false)}>
      <div
        className="donate-popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="donate-popup-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} type="button" className="donate-close" aria-label="Close" onClick={() => setOpen(false)}>
          ×
        </button>

        <div className="donate-art" aria-hidden="true">
          <span className="donate-spark s1" />
          <span className="donate-spark s2" />
          <span className="donate-spark s3" />
          <span className="donate-heart">
            <svg viewBox="0 0 24 24">
              <path d="M12 21s-7.5-4.6-9.5-9.2C1 8.3 3.2 4.5 6.9 4.5c2.1 0 3.6 1.2 5.1 3 1.5-1.8 3-3 5.1-3 3.7 0 5.9 3.8 4.4 7.3C19.5 16.4 12 21 12 21z" />
            </svg>
          </span>
        </div>

        <p className="section-label">Something Kind Is Brewing</p>
        <h2 id="donate-popup-title">Donations are opening soon!</h2>
        <p className="donate-text">
          We're putting the finishing touches on a safe way to give. Your kindness is already on its way to
          making a difference, and we can't wait to share it with you.
        </p>
        <div className="donate-actions">
          <Link to="/volunteer" className="btn btn-primary" onClick={() => setOpen(false)}>
            Volunteer Meanwhile
          </Link>
          <button type="button" className="btn btn-outline" onClick={() => setOpen(false)}>
            Got it
          </button>
        </div>
      </div>
    </div>
  )
}

export default DonatePopup
