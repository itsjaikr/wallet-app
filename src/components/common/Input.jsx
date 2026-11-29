import { useId } from 'react'

/**
 * UX4G text input with an associated <label> and optional error text.
 * Errors set aria-invalid and are linked via aria-describedby so screen readers read them with the field.
 */
export default function Input({ label, error, ...inputProps }) {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <div className={`ux4g-input-container ux4g-input-m ux4g-input-${error ? 'error' : 'default'}`}>
      <label htmlFor={id} className="ux4g-label-m-default">{label}</label>
      <div className="ux4g-input">
        <input
          id={id}
          className="ux4g-input-input"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          {...inputProps}
        />
      </div>
      {error && (
        <div className="ux4g-input-helper">
          <span id={errorId} className="ux4g-input-helper-text" role="alert">
            {error}
          </span>
        </div>
      )}
    </div>
  )
}
