const controlClass =
  'w-full bg-transparent text-[15.5px] text-[#0b1430] outline-none placeholder:text-[rgba(11,20,48,0.38)]'

/**
 * A labelled text input or textarea, styled to match the Figma form fields.
 * `value` and `onChange` are the usual controlled-input props.
 */
export default function FormField({
  label,
  name,
  value,
  onChange,
  type = 'text',
  placeholder,
  required = false,
  multiline = false,
  inputMode,
  autoComplete,
  className = '',
}) {
  return (
    <label
      className={`relative flex cursor-text flex-col gap-[3px] rounded-[14px] bg-[#f4f7ff] px-[16px] py-[10px] shadow-[inset_0_0_0_1px_rgba(11,20,48,0.1)] transition focus-within:bg-white focus-within:shadow-[inset_0_0_0_2px_#2457ff] ${className}`}
    >
      <span className="text-[11.5px] font-semibold text-[#5a6378]">{label}</span>
      {multiline ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          rows={2}
          className={`${controlClass} resize-none`}
        />
      ) : (
        <input
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          inputMode={inputMode}
          autoComplete={autoComplete}
          className={controlClass}
        />
      )}
    </label>
  )
}
