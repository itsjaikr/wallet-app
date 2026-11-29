import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../state/authContext.js'
import LanguageSwitcher from './common/LanguageSwitcher.jsx'
import { Button, Card, Input } from './common/ui.jsx'

export default function LoginView() {
  const { t } = useTranslation()
  const { login } = useAuth()
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) {
      setError(t('auth.nameRequired'))
      return
    }
    login(trimmed)
  }

  return (
    <main className="app-container login-main">
      <div className="login-card-wrap">
        <Card as="section" aria-labelledby="login-title">
          <div className="ux4g-d-flex ux4g-jc-between ux4g-ai-center ux4g-gap-s ux4g-flex-wrap">
            <h1 id="login-title" className="ux4g-heading-l-strong">{t('app.title')}</h1>
            <LanguageSwitcher />
          </div>
          <p className="ux4g-body-m-default ux4g-text-neutral-secondary">
            {t('auth.subtitle')}
          </p>
          <form onSubmit={handleSubmit} noValidate>
            <Input
              label={t('auth.nameLabel')}
              name="name"
              autoComplete="name"
              value={name}
              error={error}
              onChange={(e) => {
                setName(e.target.value)
                if (error) setError('')
              }}
            />
            <Button type="submit" className="ux4g-mt-l ux4g-w-100">{t('auth.signIn')}</Button>
          </form>
        </Card>
      </div>
    </main>
  )
}
