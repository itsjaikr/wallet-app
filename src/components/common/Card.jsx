/** UX4G outlined vertical card. Renders as <article> by default for semantic grouping. */
export default function Card({ as: Tag = 'article', header, footer, children, ...props }) {
  return (
    <Tag className="ux4g-card ux4g-card-outline ux4g-card-vertical" {...props}>
      {header && <div className="ux4g-card-header">{header}</div>}
      <div className="ux4g-card-body">{children}</div>
      {footer && <div className="ux4g-card-footer">{footer}</div>}
    </Tag>
  )
}
