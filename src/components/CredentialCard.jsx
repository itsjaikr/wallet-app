import { useTranslation } from 'react-i18next'
import { formatDate } from '../utils/helpers.js'
import CardHologram from './CardHologram.jsx'
import SecureDataMask from './common/SecureDataMask.jsx'
import { Card, Icon } from './common/ui.jsx'
import './CredentialCard.css'

// Accent theme per credential type (mapped to .card-accent-* in index.css); unknown types fall back to primary.
const CARD_ACCENTS = {
  Aadhaar: 'primary',
  'PAN Card': 'blue',
  'eKYC Profile': 'green',
  'Driving Licence': 'orange',
  Passport: 'cyan',
  'Voter ID': 'tertiary',
  'ABHA Health ID': 'skyblue',
  'Vehicle RC': 'red',
}

function MetaRow({ label, children }) {
  return (
    <div>
      <strong>{label}:</strong> {children}
    </div>
  )
}

export default function CredentialCard({ credential }) {
  const { t, i18n } = useTranslation()
  const headingId = `cred-heading-${credential.id}`
  const accent = CARD_ACCENTS[credential.type] ?? 'primary'

  return (
    <Card
      aria-labelledby={headingId}
      className={`credential-card card-accent-${accent}`}
      headerClassName="credential-card-header"
      header={
        <div className="credential-card-header-row">
          <h2 id={headingId} className="ux4g-heading-m-strong credential-card-title">
            {credential.type}
          </h2>
          <span className="credential-card-badge">
            <Icon name="check" size={12} />
            <span>{t('card.verified')}</span>
          </span>
        </div>
      }
    >
      <CardHologram type={credential.type} />
      <div className="credential-card-content ux4g-d-flex ux4g-flex-column ux4g-gap-m ux4g-h-100">
        <div className="ux4g-body-s-default ux4g-text-neutral-secondary">
          <MetaRow label={t('card.issuer')}>{credential.issuer}</MetaRow>
          <MetaRow label={t('card.holder')}>{credential.holderName}</MetaRow>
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
