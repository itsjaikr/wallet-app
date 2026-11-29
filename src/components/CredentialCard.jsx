import { useTranslation } from 'react-i18next'
import SecureDataMask from './common/SecureDataMask.jsx'
import { Card } from './common/ui.jsx'

// UX4G colour name per credential type; unknown types fall back to primary.
const CARD_COLORS = {
  Aadhaar: 'primary',
  'PAN Card': 'info',
  'eKYC Profile': 'success',
  'Driving Licence': 'warning',
}

function formatDate(isoDate, locale) {
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return isoDate
  return date.toLocaleDateString(locale, { year: 'numeric', month: 'short', day: 'numeric' })
}

function MetaRow({ label, children }) {
  return (
    <div>
      <strong>{label}:</strong> {children}
    </div>
  )
}

export default function CredentialCard({ credential, holderName }) {
  const { t, i18n } = useTranslation()
  const headingId = `cred-heading-${credential.id}`
  const color = CARD_COLORS[credential.type] ?? 'primary'

  return (
    <Card
      aria-labelledby={headingId}
      className={`credential-card ux4g-border-${color}`}
      headerClassName={`ux4g-bg-${color}-soft`}
      header={
        <div className="ux4g-d-flex ux4g-jc-between ux4g-ai-center ux4g-gap-s ux4g-flex-wrap">
          <h2 id={headingId} className="ux4g-heading-m-strong">
            {credential.type}
          </h2>
          <span className={`ux4g-tag-tonal-${color} ux4g-tag-s`}>{t('card.verified')}</span>
        </div>
      }
    >
      <div className="ux4g-d-flex ux4g-flex-column ux4g-gap-m ux4g-h-100">
        <div className="ux4g-body-s-default ux4g-text-neutral-secondary">
          <MetaRow label={t('card.issuer')}>{credential.issuer}</MetaRow>
          <MetaRow label={t('card.holder')}>{holderName || credential.holderName}</MetaRow>
          <MetaRow label={t('card.issued')}>{formatDate(credential.issuedAt, i18n.language)}</MetaRow>
        </div>

        <div className="ux4g-mt-auto ux4g-d-flex ux4g-flex-column ux4g-gap-m">
          <hr className="ux4g-divider-horizontal" />
          <SecureDataMask label={credential.sensitiveLabel} value={credential.sensitiveValue} />
        </div>
      </div>
    </Card>
  )
}
