import { useTranslation } from 'react-i18next'
import AppHeader from './components/AppHeader.jsx'
import DashboardView from './components/DashboardView.jsx'
import LoginView from './components/LoginView.jsx'
import CredentialsProvider from './state/CredentialsProvider.jsx'
import { useAuth } from './state/contexts.js'

export default function App() {
  const { t } = useTranslation()
  const { user } = useAuth()

  if (!user) return <LoginView />

  // Provider mounts only after login, so credentials state is discarded on logout.
  return (
    <CredentialsProvider>
      <a href="#main-content" className="skip-link">
        {t('common.skipToContent')}
      </a>
      <AppHeader />
      <DashboardView />
    </CredentialsProvider>
  )
}
