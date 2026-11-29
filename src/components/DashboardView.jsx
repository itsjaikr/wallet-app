import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'
import { useAuth } from '../state/authContext.js'
import { CREDENTIALS_STATUS, useCredentials } from '../state/credentialsContext.js'
import CredentialCard from './CredentialCard.jsx'
import { Alert, Button, EmptyState, Spinner } from './common/ui.jsx'

/** Renders exactly one of: loading spinner, error with retry, empty state, or the credential list. */
function CredentialsContent({ status, items, error, onRetry, holderName }) {
  const { t } = useTranslation()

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
          <Button variant="outline-danger" size="s" onClick={onRetry}>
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
          <CredentialCard credential={credential} holderName={holderName} />
        </li>
      ))}
    </ul>
  )
}

export default function DashboardView() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const { status, items, error, loadCredentials } = useCredentials()
  const isOnline = useOnlineStatus()
  const isLoading = status === CREDENTIALS_STATUS.LOADING

  useEffect(() => {
    loadCredentials()
  }, [loadCredentials])

  return (
    <main className="app-container dashboard-main" aria-busy={isLoading}>
      {!isOnline && <Alert variant="warning">{t('dashboard.offlineBanner')}</Alert>}

      <div className="dashboard-header">
        <div className="dashboard-header-text">
          <h1 className="ux4g-heading-l-strong">{t('dashboard.title')}</h1>
          <p className="ux4g-body-m-default ux4g-text-neutral-secondary">{t('dashboard.subtitle')}</p>
        </div>
        <Button
          variant="outline-primary"
          size="s"
          className="dashboard-refresh-btn"
          onClick={loadCredentials}
          disabled={isLoading}
        >
          {t('common.refresh')}
        </Button>
      </div>

      <CredentialsContent
        status={status}
        items={items}
        error={error}
        onRetry={loadCredentials}
        holderName={user?.name}
      />
    </main>
  )
}
