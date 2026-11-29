import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../state/contexts.js'
import LanguageSwitcher from './common/LanguageSwitcher.jsx'
import { Alert, Button, Card, Input } from './common/ui.jsx'
import './LoginView.css'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_PASSWORD_LENGTH = 6

/** Returns translated error messages keyed by field name; empty object when valid. */
function validateLogin({ email, password }, t) {
  const errors = {}
  if (!email) errors.email = t('auth.emailRequired')
  else if (!EMAIL_RE.test(email)) errors.email = t('auth.emailInvalid')

  if (!password) errors.password = t('auth.passwordRequired')
  else if (password.length < MIN_PASSWORD_LENGTH) errors.password = t('auth.passwordMinLength')

  return errors
}

export default function LoginView() {
  const { t } = useTranslation()
  const { login } = useAuth()
  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [authError, setAuthError] = useState('')
  const emailRef = useRef(null)
  const passwordRef = useRef(null)

  // Shared by both inputs: the input's `name` selects the field to update.
  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
    if (authError) setAuthError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const email = values.email.trim()
    const nextErrors = validateLogin({ email, password: values.password }, t)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      if (nextErrors.email) emailRef.current?.focus()
      else if (nextErrors.password) passwordRef.current?.focus()
      return
    }
    const ok = await login(email, values.password)
    if (!ok) setAuthError(t('auth.invalidCredentials'))
  }

  return (
    <main className="app-container login-main">
      <div className="login-card-wrap">
        <Card as="section" aria-labelledby="login-title">
          <div className="ux4g-d-flex ux4g-jc-between ux4g-ai-center ux4g-gap-s ux4g-flex-wrap">
            <h1 id="login-title" className="ux4g-heading-l-strong">{t('app.title')}</h1>
            <LanguageSwitcher />
          </div>
          <p className="ux4g-body-m-default ux4g-text-neutral-secondary ux4g-mb-m">
            {t('auth.subtitle')}
          </p>

          <form onSubmit={handleSubmit} noValidate className="ux4g-d-flex ux4g-flex-column ux4g-gap-m">
            {authError && <Alert variant="error">{authError}</Alert>}
            <Input
              ref={emailRef}
              label={t('auth.emailLabel')}
              name="email"
              type="email"
              autoComplete="email"
              required
              value={values.email}
              error={errors.email}
              onChange={handleChange}
            />
            <Input
              ref={passwordRef}
              label={t('auth.passwordLabel')}
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={values.password}
              error={errors.password}
              onChange={handleChange}
            />
            <Button type="submit" className="ux4g-mt-s ux4g-w-100">{t('auth.signIn')}</Button>
          </form>
        </Card>
      </div>
    </main>
  )
}
