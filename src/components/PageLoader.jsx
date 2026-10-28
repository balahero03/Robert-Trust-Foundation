import './PageLoader.css'

function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-live="polite">
      <svg className="page-loader-heart" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21s-7.5-4.6-9.5-9.2C1 8.3 3.2 4.5 6.9 4.5c2.1 0 3.6 1.2 5.1 3 1.5-1.8 3-3 5.1-3 3.7 0 5.9 3.8 4.4 7.3C19.5 16.4 12 21 12 21z" />
      </svg>
      <p>Loading with love…</p>
    </div>
  )
}

export default PageLoader
