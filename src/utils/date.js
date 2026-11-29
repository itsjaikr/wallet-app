/** Formats an ISO date for display in `locale` (e.g. "12 Apr 2024"); returns the input unchanged if unparseable. */
export function formatDate(isoDate, locale) {
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return isoDate
  return date.toLocaleDateString(locale, { year: 'numeric', month: 'short', day: 'numeric' })
}
