/**
 * UX4G alert. Errors use role="alert" (assertive); others use role="status" (polite).
 * variant: info | success | warning | error
 */
export default function Alert({ variant = 'info', children }) {
  return (
    <div role={variant === 'error' ? 'alert' : 'status'} className={`ux4g-alert ux4g-alert-${variant}`}>
      {children}
    </div>
  )
}
