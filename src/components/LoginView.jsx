import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../state/authContext.js'
import LanguageSwitcher from './common/LanguageSwitcher.jsx'
import { Button, Card, Input } from './common/ui.jsx'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_PASSWORD_LENGTH = 6

export default function LoginView() {
  const { t } = useTranslation()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})

  const clearError = (field) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const validate = (trimmedEmail) => {
    const next = {}
    if (!trimmedEmail) next.email = t('auth.emailRequired')
    else if (!EMAIL_RE.test(trimmedEmail)) next.email = t('auth.emailInvalid')

    if (!password) next.password = t('auth.passwordRequired')
    else if (password.length < MIN_PASSWORD_LENGTH) next.password = t('auth.passwordMinLength')

    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmedEmail = email.trim()
    const nextErrors = validate(trimmedEmail)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    login(trimmedEmail)
  }

  const header = (
    <div className="ux4g-d-flex ux4g-jc-between ux4g-ai-center ux4g-gap-s ux4g-flex-wrap">
      <h1 id="login-title" className="ux4g-heading-l-strong">{t('app.title')}</h1>
      <LanguageSwitcher />
    </div>
  )

  const form = (
    <form onSubmit={handleSubmit} noValidate className="ux4g-d-flex ux4g-flex-column ux4g-gap-m">
      <Input
        label={t('auth.emailLabel')}
        name="email"
        type="email"
        autoComplete="email"
        value={email}
        error={errors.email}
        onChange={(e) => {
          setEmail(e.target.value)
          clearError('email')
        }}
      />
      <Input
        label={t('auth.passwordLabel')}
        name="password"
        type="password"
        autoComplete="current-password"
        value={password}
        error={errors.password}
        onChange={(e) => {
          setPassword(e.target.value)
          clearError('password')
        }}
      />
      <Button type="submit" className="ux4g-mt-s ux4g-w-100">{t('auth.signIn')}</Button>
    </form>
  )

  return (
    <main className="app-container login-main">
      <div className="login-card-wrap">
        <Card as="section" aria-labelledby="login-title">
          {header}
          <p className="ux4g-body-m-default ux4g-text-neutral-secondary ux4g-mb-m">
            {t('auth.subtitle')}
          </p>
          {form}
        </Card>
      </div>
    </main>
  )
}
