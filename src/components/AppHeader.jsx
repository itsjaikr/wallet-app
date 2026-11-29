import { useTranslation } from 'react-i18next'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'
import { useAuth } from '../state/authContext.js'
import LanguageSwitcher from './common/LanguageSwitcher.jsx'
import { Button, Icon } from './common/ui.jsx'

function OnlineStatusBadge() {
  const { t } = useTranslation()
  const isOnline = useOnlineStatus()
  const label = t(isOnline ? 'common.online' : 'common.offline')
  const tone = isOnline ? 'success' : 'warning'

  return (
    <span
      role="status"
      aria-label={label}
      className={`ux4g-d-inline-flex ux4g-ai-center ux4g-gap-2xs ux4g-tag-s ux4g-tag-tonal-${tone}`}
    >
      <Icon name={isOnline ? 'wifi' : 'wifi-off'} />
      <span>{label}</span>
    </span>
  )
}

export default function AppHeader() {
  const { t } = useTranslation()
  const { user, logout } = useAuth()

  return (
    <header className="ux4g-navbar">
      <div className="app-container app-navbar-wrap">
        <div className="app-navbar-brand">
          <span className="ux4g-heading-s-strong">{t('app.title')}</span>
          <OnlineStatusBadge />
        </div>

        <div className="app-navbar-actions">
          <LanguageSwitcher />
          <span className="ux4g-body-m-default app-navbar-user">
            {t('auth.signedInAs')} <strong>{user.name}</strong>
          </span>
          <Button variant="outline-primary" size="s" onClick={logout}>
            {t('auth.logOut')}
          </Button>
        </div>
      </div>
    </header>
  )
}
