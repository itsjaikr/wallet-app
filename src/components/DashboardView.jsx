import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'
import { CREDENTIALS_STATUS, useCredentials } from '../state/contexts.js'
import CredentialCard from './CredentialCard.jsx'
import { Alert, Button, EmptyState, Spinner } from './common/ui.jsx'
import './DashboardView.css'

const STATE_TABS = [
  { id: 'normal', label: 'Normal' },
  { id: 'error', label: 'Error' },
  { id: 'empty', label: 'Empty' },
]

function StateTabs({ value, onChange }) {
  const { t } = useTranslation()
  const tabRefs = useRef([])

  const handleKeyDown = (e, index) => {
    let nextIndex = null
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % STATE_TABS.length
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + STATE_TABS.length) % STATE_TABS.length
    else if (e.key === 'Home') nextIndex = 0
    else if (e.key === 'End') nextIndex = STATE_TABS.length - 1
    if (nextIndex === null) return

    e.preventDefault()
    onChange(STATE_TABS[nextIndex].id)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <div
      role="tablist"
      lang="en"
      aria-label={t('dashboard.simulateState')}
      className="state-tabs"
    >
      {STATE_TABS.map(({ id, label }, index) => {
        const active = value === id
        return (
          <button
            key={id}
            ref={(el) => {
              tabRefs.current[index] = el
            }}
            id={`state-tab-${id}`}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls="credentials-panel"
            tabIndex={active ? 0 : -1}
            className={`state-tab${active ? ' state-tab-active' : ''}`}
            onClick={() => onChange(id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}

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

function OfflineBanner() {
  const { t } = useTranslation()
  const isOnline = useOnlineStatus()
  if (isOnline) return null
  return <Alert variant="warning">{t('dashboard.offlineBanner')}</Alert>
}

export default function DashboardView() {
  const { status, mockMode, setMockMode, loadCredentials } = useCredentials()
  const isLoading = status === CREDENTIALS_STATUS.LOADING

  return (
    <main id="main-content" tabIndex={-1} className="app-container dashboard-main" aria-busy={isLoading}>
      <OfflineBanner />
      <DashboardHeader isLoading={isLoading} onRefresh={loadCredentials} />
      <StateTabs value={mockMode} onChange={setMockMode} />
      <div id="credentials-panel" role="tabpanel" aria-labelledby={`state-tab-${mockMode}`}>
        <CredentialsContent />
      </div>
    </main>
  )
}
