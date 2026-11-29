import AppHeader from './components/AppHeader.jsx'
import DashboardView from './components/DashboardView.jsx'
import LoginView from './components/LoginView.jsx'
import { useAuth } from './state/authContext.js'
import CredentialsProvider from './state/CredentialsProvider.jsx'

export default function App() {
  const { user } = useAuth()

  if (!user) return <LoginView />

  // Provider mounts only after login, so credentials state is discarded on logout.
  return (
    <CredentialsProvider>
      <AppHeader />
      <DashboardView />
    </CredentialsProvider>
  )
}
