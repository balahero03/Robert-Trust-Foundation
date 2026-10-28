function FormStatus({ status, successText }) {
  if (status === 'success') {
    return <p className="form-status form-status-success" role="status">{successText}</p>
  }
  if (status === 'error') {
    return (
      <p className="form-status form-status-error" role="alert">
        We couldn't send this right now. Please try again in a moment, or email us at hello@robertstrust.org.
      </p>
    )
  }
  return null
}

export function SubmitButton({ status, children }) {
  const submitting = status === 'submitting'
  return (
    <button type="submit" className="btn btn-primary" disabled={submitting} aria-busy={submitting}>
      {submitting && <span className="spinner" aria-hidden="true" />}
      {submitting ? 'Sending…' : children}
    </button>
  )
}

export default FormStatus
