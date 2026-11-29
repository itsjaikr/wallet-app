import { useId } from 'react'

/** Joins class names, skipping empty ones. */
const cx = (...classNames) => classNames.filter(Boolean).join(' ')

// Feather icon paths (MIT); inline SVG avoids downloading the ~340 KB icon font.
const ICON_PATHS = {
  wifi: [
    'M5 12.55a11 11 0 0 1 14.08 0',
    'M1.42 9a16 16 0 0 1 21.16 0',
    'M8.53 16.11a6 6 0 0 1 6.95 0',
    'M12 20h.01',
  ],
  'wifi-off': [
    'M1 1l22 22',
    'M16.72 11.06A10.94 10.94 0 0 1 19 12.55',
    'M5 12.55a10.94 10.94 0 0 1 5.17-2.39',
    'M10.71 5.05A16 16 0 0 1 22.58 9',
    'M1.42 9a15.91 15.91 0 0 1 4.7-2.88',
    'M8.53 16.11a6 6 0 0 1 6.95 0',
    'M12 20h.01',
  ],
  inbox: [
    'M22 12h-6l-2 3h-4l-2-3H2',
    'M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z',
  ],
  check: ['M20 6L9 17l-5-5'],
}

/** Decorative icon; pair with visible or aria-label text. */
export function Icon({ name, size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {(ICON_PATHS[name] ?? []).map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

/**
 * UX4G alert. Errors use role="alert" (assertive); others use role="status" (polite).
 * variant: info | success | warning | error
 */
export function Alert({ variant = 'info', children }) {
  return (
    <div role={variant === 'error' ? 'alert' : 'status'} className={`ux4g-alert ux4g-alert-${variant}`}>
      {children}
    </div>
  )
}

/**
 * UX4G button. Native <button> keeps keyboard support (Tab / Enter / Space) built in.
 * variant: primary | outline-primary | tonal-primary | text-primary | danger | outline-neutral ...
 * size: xs | s | m | l | xl
 */
export function Button({ variant = 'primary', size = 'm', type = 'button', className, ...props }) {
  return <button type={type} className={cx(`ux4g-btn-${variant}`, `ux4g-btn-${size}`, className)} {...props} />
}

/** UX4G outlined vertical card. Renders as <article> by default for semantic grouping. */
export function Card({ as: Tag = 'article', header, headerClassName, className, children, ...props }) {
  return (
    <Tag className={cx('ux4g-card ux4g-card-outline ux4g-card-vertical', className)} {...props}>
      {header && <div className={cx('ux4g-card-header', headerClassName)}>{header}</div>}
      <div className="ux4g-card-body">{children}</div>
    </Tag>
  )
}

/** UX4G empty state. */
export function EmptyState({ title, description }) {
  return (
    <div className="ux4g-empty-state">
      <Icon name="inbox" size={48} />
      <h2 className="ux4g-heading-s-strong">{title}</h2>
      {description && <p className="ux4g-body-m-default">{description}</p>}
    </div>
  )
}

/**
 * UX4G text input with an associated <label> and optional error text.
 * Errors set aria-invalid and are linked via aria-describedby so screen readers read them with the field.
 */
export function Input({ label, error, ...inputProps }) {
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

/** UX4G spinner, announced to assistive tech as a polite status. Pass a translated `label`. */
export function Spinner({ label, size = 'l' }) {
  return (
    <span role="status" className={`ux4g-spinner-primary-full ux4g-spinner-${size}`}>
      <span className="visually-hidden">{label}</span>
    </span>
  )
}
