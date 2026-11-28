/**
 * UX4G button. Native <button> keeps keyboard support (Tab / Enter / Space) built in.
 * variant: primary | outline-primary | tonal-primary | text-primary | danger | outline-neutral ...
 * size: xs | s | m | l | xl
 */
export default function Button({ variant = 'primary', size = 'm', type = 'button', className = '', ...props }) {
  return <button type={type} className={`ux4g-btn-${variant} ux4g-btn-${size} ${className}`.trim()} {...props} />
}
