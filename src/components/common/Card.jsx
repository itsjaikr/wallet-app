/** UX4G outlined vertical card. Renders as <article> by default for semantic grouping. */
export default function Card({
  as: Tag = 'article',
  header,
  headerClassName = '',
  className = '',
  children,
  ...props
}) {
  return (
    <Tag className={`ux4g-card ux4g-card-outline ux4g-card-vertical ${className}`.trim()} {...props}>
      {header && <div className={`ux4g-card-header ${headerClassName}`.trim()}>{header}</div>}
      <div className="ux4g-card-body">{children}</div>
    </Tag>
  )
}
