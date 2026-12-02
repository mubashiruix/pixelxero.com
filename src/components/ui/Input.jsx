/*
 * Labelled form input. Pass `as="textarea"` for multi-line text.
 */
export default function Input({ label, as = 'input', id, ...props }) {
  const inputId = id ?? `field-${props.name}`
  const Field = as

  return (
    <label className="field" htmlFor={inputId}>
      {label && <span className="field__label">{label}</span>}
      <Field id={inputId} className="field__control" {...props} />
    </label>
  )
}
