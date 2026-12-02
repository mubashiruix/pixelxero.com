import { useState } from 'react'
import Input from './Input.jsx'
import Button from './Button.jsx'

/*
 * Reusable lead capture form.
 * fields: [{ name, label, placeholder, type? }]
 * No backend is connected yet, so submit only shows a confirmation.
 * Connect `onSubmit` to a real endpoint when it is ready.
 */
export default function LeadForm({ fields, submitLabel, onSubmit, className = '' }) {
  const [isSent, setIsSent] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    onSubmit?.(data)
    setIsSent(true)
  }

  if (isSent) {
    return (
      <div className={`lead-form__success ${className}`} role="status">
        <strong>Thank you!</strong>
        <p>We received your request and will be in touch soon.</p>
      </div>
    )
  }

  return (
    <form className={`lead-form ${className}`} onSubmit={handleSubmit}>
      <div className="lead-form__grid">
        {fields.map((field) => (
          <Input key={field.name} {...field} required />
        ))}
      </div>
      <Button type="submit" size="lg" fullWidth>
        {submitLabel}
      </Button>
    </form>
  )
}
