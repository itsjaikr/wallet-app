import { useId } from 'react'

/**
 * UX4G text input with an associated <label> and helper/error text.
 * Errors set aria-invalid and are linked via aria-describedby so screen readers read them with the field.
 */
export default function Input({ label, error, helper, size = 'm', ...inputProps }) {
  const id = useId()
  const helperId = `${id}-helper`
  const message = error || helper

  return (
    <div className={`ux4g-input-container ux4g-input-${size} ux4g-input-${error ? 'error' : 'default'}`}>
      <label htmlFor={id} className="ux4g-label-m-default">{label}</label>
      <div className="ux4g-input">
        <input
          id={id}
          className="ux4g-input-input"
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? helperId : undefined}
          {...inputProps}
        />
      </div>
      {message && (
        <div className="ux4g-input-helper">
          <span id={helperId} className="ux4g-input-helper-text" role={error ? 'alert' : undefined}>
            {message}
          </span>
        </div>
      )}
    </div>
  )
}
