import { useTranslation } from 'react-i18next'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'
import { CREDENTIALS_STATUS, useCredentials } from '../state/contexts.js'
import CredentialCard from './CredentialCard.jsx'
import { Alert, Button, EmptyState, Spinner } from './common/ui.jsx'

const MOCK_STATES = [
  { id: 'normal', label: 'Normal' },
  { id: 'error', label: 'Error' },
  { id: 'empty', label: 'Empty' },
]

function MockStateSwitcher({ value, onChange }) {
  const { t } = useTranslation()

  return (
    <div
      role="group"
      lang="en"
      aria-label={t('dashboard.simulateState')}
      className="ux4g-d-inline-flex ux4g-gap-2xs"
    >
      {MOCK_STATES.map(({ id, label }) => {
        const active = value === id
        return (
          <Button
            key={id}
            variant={active ? 'primary' : 'outline-neutral'}
            size="xs"
            aria-pressed={active}
            onClick={() => onChange(id)}
          >
            {label}
          </Button>
        )
      })}
    </div>
  )
}

function DashboardHeader({ isLoading, mockMode, onMockModeChange, onRefresh }) {
  const { t } = useTranslation()

  return (
    <div className="dashboard-header">
      <div className="dashboard-header-text">
        <h1 className="ux4g-heading-l-strong">{t('dashboard.title')}</h1>
        <p className="ux4g-body-m-default ux4g-text-neutral-secondary">{t('dashboard.subtitle')}</p>
      </div>
      <div className="dashboard-header-actions">
        <MockStateSwitcher value={mockMode} onChange={onMockModeChange} />
        <Button
          variant="outline-primary"
          size="s"
          className="dashboard-refresh-btn"
          onClick={onRefresh}
          disabled={isLoading}
        >
          {t('common.refresh')}
        </Button>
      </div>
    </div>
  )
}

function CredentialsContent() {
  const { t } = useTranslation()
  const { status, items, error, loadCredentials } = useCredentials()

  if (status === CREDENTIALS_STATUS.LOADING) {
    return (
      <div className="ux4g-d-flex ux4g-jc-center ux4g-py-xl">
        <Spinner label={t('dashboard.loading')} />
      </div>
    )
  }

  if (status === CREDENTIALS_STATUS.ERROR) {
    return (
      <Alert variant="error">
        <div className="ux4g-d-flex ux4g-jc-between ux4g-ai-center ux4g-gap-m ux4g-w-100 ux4g-flex-wrap">
          <span>{t(error.key, error.params)}</span>
          <Button variant="outline-danger" size="s" onClick={loadCredentials}>
            {t('common.retry')}
          </Button>
        </div>
      </Alert>
    )
  }

  if (items.length === 0) {
    return (
      <EmptyState title={t('dashboard.emptyTitle')} description={t('dashboard.emptyDescription')} />
    )
  }

  return (
    <ul className="credential-list" aria-label={t('dashboard.listLabel')}>
      {items.map((credential) => (
        <li key={credential.id}>
          <CredentialCard credential={credential} />
        </li>
      ))}
    </ul>
  )
}

export default function DashboardView() {
  const { t } = useTranslation()
  const { status, mockMode, setMockMode, loadCredentials } = useCredentials()
  const isOnline = useOnlineStatus()
  const isLoading = status === CREDENTIALS_STATUS.LOADING

  return (
    <main id="main-content" tabIndex={-1} className="app-container dashboard-main" aria-busy={isLoading}>
      {!isOnline && <Alert variant="warning">{t('dashboard.offlineBanner')}</Alert>}
      <DashboardHeader
        isLoading={isLoading}
        mockMode={mockMode}
        onMockModeChange={setMockMode}
        onRefresh={loadCredentials}
      />
      <CredentialsContent />
    </main>
  )
}
