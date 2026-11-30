import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getLastChars, maskValue } from '../../utils/helpers.js'
import { Button } from './ui.jsx'
import './SecureDataMask.css'

/**
 * Displays a sensitive string masked by default (e.g. XXXX-XXXX-9012).
 * Clicking "Tap to Reveal" shows the value and auto-masks it after `timeoutMs`,
 * clearing the unmasked value from local component state.
 */
export default function SecureDataMask({ value, label, timeoutMs = 10000 }) {
  const { t } = useTranslation()
  const [revealedValue, setRevealedValue] = useState(null)
  const [announcement, setAnnouncement] = useState('')
  const timerRef = useRef(null)
  const valueId = useId()

  const isRevealed = revealedValue !== null

  const clearTimer = () => {
    clearTimeout(timerRef.current)
    timerRef.current = null
  }

  const hide = () => {
    clearTimer()
    setRevealedValue(null)
    setAnnouncement(t('mask.hiddenAnnouncement', { label }))
  }

  const reveal = () => {
    clearTimer()
    setRevealedValue(value)
    const seconds = Math.round(timeoutMs / 1000)
    setAnnouncement(t('mask.revealedAnnouncement', { label, seconds }))
    timerRef.current = setTimeout(hide, timeoutMs)
  }

  useEffect(() => clearTimer, [])

  // Memoize masked output and trailing digits so regex work only runs when `value` changes.
  const { masked, lastChars } = useMemo(
    () => ({ masked: maskValue(value), lastChars: getLastChars(value) }),
    [value],
  )

  // Everything that differs between the hidden and revealed states, described in one place.
  const view = isRevealed
    ? {
        displayValue: revealedValue,
        valueAriaLabel: undefined, // the visible value is its own accessible name
        buttonVariant: 'outline-neutral',
        buttonText: t('mask.hide'),
        buttonAriaLabel: t('mask.hideLabel', { label }),
        onToggle: hide,
      }
    : {
        displayValue: masked,
        valueAriaLabel: lastChars
          ? t('mask.hiddenWithLast', { label, lastChars })
          : t('mask.hiddenLabel', { label }),
        buttonVariant: 'outline-primary',
        buttonText: t('mask.reveal'),
        buttonAriaLabel: t('mask.revealLabel', { label }),
        onToggle: reveal,
      }

  return (
    <div className="secure-mask">
      <div className="secure-mask-info">
        <div className="ux4g-label-s-default ux4g-text-neutral-secondary">{label}</div>
        <span id={valueId} className="ux4g-body-m-strong secure-value" aria-label={view.valueAriaLabel}>
          {view.displayValue}
        </span>
      </div>

      <Button
        variant={view.buttonVariant}
        size="m"
        className="secure-mask-btn"
        onClick={view.onToggle}
        aria-pressed={isRevealed}
        aria-controls={valueId}
        aria-label={view.buttonAriaLabel}
      >
        {view.buttonText}
      </Button>

      <RevealCountdown active={isRevealed} durationMs={timeoutMs} />

      <span className="visually-hidden" aria-live="polite" aria-atomic="true">
        {announcement}
      </span>
    </div>
  )
}

/** Always reserves vertical space so revealing/hiding never shifts card height. */
function RevealCountdown({ active, durationMs }) {
  return (
    <div
      className={`secure-mask-loader${active ? ' secure-mask-loader-active' : ''}`}
      aria-hidden="true"
    >
      {active && (
        <div className="secure-mask-loader-bar" style={{ animationDuration: `${durationMs}ms` }} />
      )}
    </div>
  )
}
