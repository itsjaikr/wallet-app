/** UX4G spinner, announced to assistive tech as a polite status. */
export default function Spinner({ label = 'Loading', size = 'l' }) {
  return (
    <span role="status" className={`ux4g-spinner-primary-full ux4g-spinner-${size}`}>
      <span className="visually-hidden">{label}</span>
    </span>
  )
}
