import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'
import { useAuth } from '../state/authContext.js'
import { useCredentials } from '../state/credentialsContext.js'
import CredentialCard from './CredentialCard.jsx'
import { Alert, Button, EmptyState, Spinner } from './common'

export default function DashboardView() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const { status, items, error, loadCredentials } = useCredentials()
  const isOnline = useOnlineStatus()

  useEffect(() => {
    loadCredentials()
  }, [loadCredentials])

  const isLoading = status === 'loading'

  return (
    <main
      className="ux4g-container ux4g-py-l ux4g-d-flex ux4g-flex-column ux4g-gap-l"
      aria-busy={isLoading}
    >
      {!isOnline && <Alert variant="warning">{t('dashboard.offlineBanner')}</Alert>}

      <div className="ux4g-d-flex ux4g-jc-between ux4g-ai-center ux4g-gap-m ux4g-flex-wrap">
        <div>
          <h1 className="ux4g-heading-l-strong">{t('dashboard.title')}</h1>
          <p className="ux4g-body-m-default ux4g-text-neutral-secondary">
            {t('dashboard.subtitle')}
          </p>
        </div>
        <Button
          variant="outline-primary"
          size="s"
          onClick={loadCredentials}
          disabled={isLoading}
        >
          {t('common.refresh')}
        </Button>
      </div>

      {isLoading && (
        <div className="ux4g-d-flex ux4g-jc-center ux4g-py-xl">
          <Spinner label={t('dashboard.loading')} size="l" />
        </div>
      )}

      {status === 'error' && (
        <Alert variant="error">
          <div className="ux4g-d-flex ux4g-jc-between ux4g-ai-center ux4g-gap-m ux4g-w-100 ux4g-flex-wrap">
            <span>{error}</span>
            <Button variant="outline-danger" size="s" onClick={loadCredentials}>
              {t('common.retry')}
            </Button>
          </div>
        </Alert>
      )}

      {status === 'success' && items.length === 0 && (
        <EmptyState
          title={t('dashboard.emptyTitle')}
          description={t('dashboard.emptyDescription')}
        />
      )}

      {status === 'success' && items.length > 0 && (
        <ul
          className="credential-list ux4g-grid ux4g-grid-auto-fit-300 ux4g-gap-l"
          aria-label={t('dashboard.listLabel')}
        >
          {items.map((credential) => (
            <li key={credential.id}>
              <CredentialCard credential={credential} holderName={user?.name} />
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
