import { useTranslation } from 'react-i18next'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'
import { useAuth } from '../state/authContext.js'
import { Button, LanguageSwitcher } from './common'

export default function AppHeader() {
  const { t } = useTranslation()
  const { user, logout } = useAuth()
  const isOnline = useOnlineStatus()

  return (
    <header className="ux4g-navbar">
      <div className="ux4g-navbar-wrap ux4g-container">
        <div className="ux4g-d-flex ux4g-ai-center ux4g-gap-s">
          <span className="ux4g-heading-s-strong">{t('app.title')}</span>
          <span
            role="status"
            aria-label={isOnline ? t('common.online') : t('common.offline')}
            className={`status-badge ux4g-d-inline-flex ux4g-ai-center ux4g-gap-2xs ux4g-tag-s ${
              isOnline ? 'ux4g-tag-tonal-success' : 'ux4g-tag-tonal-warning'
            }`}
          >
            <i className="ux4g-icon-outlined" aria-hidden="true">
              {isOnline ? 'wifi' : 'wifi_off'}
            </i>
            <span>{isOnline ? t('common.online') : t('common.offline')}</span>
          </span>
        </div>
        <div className="ux4g-navbar-right ux4g-ai-center ux4g-gap-m ux4g-flex-wrap">
          <LanguageSwitcher />
          <span className="ux4g-body-m-default">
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
