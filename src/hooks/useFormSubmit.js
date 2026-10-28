import { useState } from 'react'

const endpoint = import.meta.env.VITE_FORM_ENDPOINT

export function useFormSubmit() {
  const [status, setStatus] = useState('idle')

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('submitting')
    try {
      if (!endpoint) throw new Error('VITE_FORM_ENDPOINT is not set, so form submissions are not connected yet.')
      const res = await fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error(`Form submission failed with status ${res.status}`)
      form.reset()
      setStatus('success')
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return { status, handleSubmit }
}
