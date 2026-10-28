import { useState } from 'react'
import './SmartImage.css'

function SmartImage({ src, alt = '', className = '', fallbackText = 'Photo coming soon', ...rest }) {
  const [status, setStatus] = useState('loading')

  if (!src || status === 'error') {
    return (
      <div
        className={`img-fallback ${className}`.trim()}
        role="img"
        aria-label={alt ? `${alt} (${fallbackText.toLowerCase()})` : fallbackText}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 21s-7.5-4.6-9.5-9.2C1 8.3 3.2 4.5 6.9 4.5c2.1 0 3.6 1.2 5.1 3 1.5-1.8 3-3 5.1-3 3.7 0 5.9 3.8 4.4 7.3C19.5 16.4 12 21 12 21z" />
        </svg>
        <span>{fallbackText}</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`${className} ${status === 'loading' ? 'img-loading' : ''}`.trim()}
      loading="lazy"
      decoding="async"
      onLoad={() => setStatus('loaded')}
      onError={() => setStatus('error')}
      {...rest}
    />
  )
}

export default SmartImage
