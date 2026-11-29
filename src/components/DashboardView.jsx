import { useTranslation } from 'react-i18next'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'
import { CREDENTIALS_STATUS, useAuth, useCredentials } from '../state/contexts.js'
import CredentialCard from './CredentialCard.jsx'
import { Alert, Button, EmptyState, Spinner } from './common/ui.jsx'

function DashboardHeader({ isLoading, onRefresh }) {
  const { t } = useTranslation()

  return (
    <div className="dashboard-header">
      <div className="dashboard-header-text">
        <h1 className="ux4g-heading-l-strong">{t('dashboard.title')}</h1>
        <p className="ux4g-body-m-default ux4g-text-neutral-secondary">{t('dashboard.subtitle')}</p>
      </div>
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
  )
}

function CredentialsContent() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const { status, items, error, loadCredentials } = useCredentials()

  if (status === CREDENTIALS_STATUS.LOADING) {
    return (
      <div className="ux4g-d-flex ux4g-jc-center ux4g-py-xl">
        <Spinner label={t('dashboard.loading')} size="l" />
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
          <CredentialCard credential={credential} holderName={user?.name} />
        </li>
      ))}
    </ul>
  )
}

export default function DashboardView() {
  const { t } = useTranslation()
  const { status, loadCredentials } = useCredentials()
  const isOnline = useOnlineStatus()
  const isLoading = status === CREDENTIALS_STATUS.LOADING

  return (
    <main className="app-container dashboard-main" aria-busy={isLoading}>
      {!isOnline && <Alert variant="warning">{t('dashboard.offlineBanner')}</Alert>}
      <DashboardHeader isLoading={isLoading} onRefresh={loadCredentials} />
      <CredentialsContent />
    </main>
  )
}
