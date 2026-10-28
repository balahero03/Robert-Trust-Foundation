import { Component } from 'react'
import './ErrorBoundary.css'

class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('Something went wrong while rendering:', error, info.componentStack)
  }

  render() {
    if (!this.state.error) return this.props.children

    return (
      <section className="mended-heart">
        <div className="container mended-heart-inner">
          <svg className="mended-heart-art" viewBox="0 0 120 110" aria-hidden="true">
            <path
              className="mended-heart-shape"
              d="M60 100 C 20 72, 6 52, 6 32 C 6 16, 18 6, 32 6 C 44 6, 54 13, 60 24 C 66 13, 76 6, 88 6 C 102 6, 114 16, 114 32 C 114 52, 100 72, 60 100 Z"
            />
            <g transform="rotate(-28 60 46)">
              <rect className="mended-heart-plaster" x="26" y="36" width="68" height="20" rx="10" />
              <rect className="mended-heart-pad" x="50" y="36" width="20" height="20" />
              <circle cx="36" cy="42" r="1.4" /><circle cx="36" cy="50" r="1.4" />
              <circle cx="84" cy="42" r="1.4" /><circle cx="84" cy="50" r="1.4" />
            </g>
          </svg>
          <p className="section-label">A little stumble</p>
          <h1>Even kind hearts need mending sometimes.</h1>
          <p className="mended-heart-text">
            This page didn't load the way it should. Our hearts are still here, so let's try again
            together.
          </p>
          <div className="mended-heart-actions">
            <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
              Try Again
            </button>
            <a href="/" className="btn btn-outline">Back to Home</a>
          </div>
        </div>
      </section>
    )
  }
}

export default ErrorBoundary
