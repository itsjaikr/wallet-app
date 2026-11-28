import { useAuth } from '../state/authContext.js'
import { Button } from './common'

export default function AppHeader() {
  const { user, logout } = useAuth()

  return (
    <header className="ux4g-navbar">
      <div className="ux4g-navbar-wrap ux4g-container">
        <span className="ux4g-heading-s-strong">Credential Wallet</span>
        <div className="ux4g-navbar-right ux4g-ai-center ux4g-gap-m">
          <span className="ux4g-body-m-default">Signed in as <strong>{user.name}</strong></span>
          <Button variant="outline-primary" size="s" onClick={logout}>Log out</Button>
        </div>
      </div>
    </header>
  )
}
