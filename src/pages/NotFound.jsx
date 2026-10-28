import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="page-hero not-found">
      <div className="container">
        <p className="section-label">404 · Page not found</p>
        <h1>This page wandered off.</h1>
        <p>The page you're looking for doesn't exist, but there's still plenty of love to find here.</p>
        <span className="page-hero-accent" />
        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary">Back to Home</Link>
          <Link to="/contact" className="btn btn-outline">Contact Us</Link>
        </div>
      </div>
    </section>
  )
}

export default NotFound
