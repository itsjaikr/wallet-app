import { useTranslation } from 'react-i18next'
import { Button } from './ui.jsx'

const LANGUAGES = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'hi', label: 'हिं', name: 'हिन्दी' },
]

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation()

  return (
    <div
      role="group"
      aria-label={t('common.language')}
      className="ux4g-d-inline-flex ux4g-gap-2xs"
    >
      {LANGUAGES.map(({ code, label, name }) => {
        const active = i18n.language === code
        return (
          <Button
            key={code}
            variant={active ? 'primary' : 'outline-neutral'}
            size="xs"
            lang={code}
            aria-label={name}
            aria-pressed={active}
            onClick={() => i18n.changeLanguage(code)}
          >
            {label}
          </Button>
        )
      })}
    </div>
  )
}
