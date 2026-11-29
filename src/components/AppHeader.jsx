import { useTranslation } from 'react-i18next'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'
import { useAuth } from '../state/authContext.js'
import LanguageSwitcher from './common/LanguageSwitcher.jsx'
import { Button, Icon } from './common/ui.jsx'

export default function AppHeader() {
  const { t } = useTranslation()
  const { user, logout } = useAuth()
  const isOnline = useOnlineStatus()

  const statusBadge = (
    <span
      role="status"
      aria-label={isOnline ? t('common.online') : t('common.offline')}
      className={`ux4g-d-inline-flex ux4g-ai-center ux4g-gap-2xs ux4g-tag-s ${
        isOnline ? 'ux4g-tag-tonal-success' : 'ux4g-tag-tonal-warning'
      }`}
    >
      <Icon name={isOnline ? 'wifi' : 'wifi-off'} />
      <span>{isOnline ? t('common.online') : t('common.offline')}</span>
    </span>
  )

  const brand = (
    <div className="app-navbar-brand">
      <span className="ux4g-heading-s-strong">{t('app.title')}</span>
      {statusBadge}
    </div>
  )

  const actions = (
    <div className="app-navbar-actions">
      <LanguageSwitcher />
      <span className="ux4g-body-m-default app-navbar-user">
        {t('auth.signedInAs')} <strong>{user.name}</strong>
      </span>
      <Button variant="outline-primary" size="s" onClick={logout}>
        {t('auth.logOut')}
      </Button>
    </div>
  )

  return (
    <header className="ux4g-navbar">
      <div className="app-container app-navbar-wrap">
        {brand}
        {actions}
      </div>
    </header>
  )
}
