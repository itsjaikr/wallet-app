/** UX4G empty state with an optional action (e.g. a Button). */
export default function EmptyState({ title, description, icon = 'inbox', action }) {
  return (
    <div className="ux4g-empty-state">
      <i className="ux4g-icon-outlined" aria-hidden="true">{icon}</i>
      <h2 className="ux4g-heading-s-strong">{title}</h2>
      {description && <p className="ux4g-body-m-default">{description}</p>}
      {action}
    </div>
  )
}
