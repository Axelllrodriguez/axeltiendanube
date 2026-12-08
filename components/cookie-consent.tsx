'use client'

import { useEffect, useState } from 'react'
import { Analytics } from '@vercel/analytics/next'
import { Cookie } from 'lucide-react'

const CONSENT_COOKIE = 'axel-cookie-consent'
const CONSENT_MAX_AGE = 60 * 60 * 24 * 180
const SETTINGS_EVENT = 'open-cookie-preferences'

type Consent = 'accepted' | 'rejected'

function readConsent(): Consent | null {
  const value = document.cookie
    .split('; ')
    .find((cookie) => cookie.startsWith(`${CONSENT_COOKIE}=`))
    ?.split('=')[1]

  return value === 'accepted' || value === 'rejected' ? value : null
}

export function CookieConsent() {
  const [consent, setConsent] = useState<Consent | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const savedConsent = readConsent()
    setConsent(savedConsent)
    setOpen(savedConsent === null)

    const openPreferences = () => setOpen(true)
    window.addEventListener(SETTINGS_EVENT, openPreferences)
    return () => window.removeEventListener(SETTINGS_EVENT, openPreferences)
  }, [])

  function chooseConsent(choice: Consent) {
    const secure = window.location.protocol === 'https:' ? '; Secure' : ''
    document.cookie = `${CONSENT_COOKIE}=${choice}; Max-Age=${CONSENT_MAX_AGE}; Path=/; SameSite=Lax${secure}`
    setConsent(choice)
    setOpen(false)
  }

  return (
    <>
      {consent === 'accepted' && process.env.NODE_ENV === 'production' && <Analytics />}
      {open && (
        <aside
          aria-labelledby="cookie-consent-title"
          className="fixed inset-x-3 bottom-3 z-[70] mx-auto grid max-h-[calc(100dvh-1.5rem)] max-w-4xl gap-5 overflow-y-auto rounded-2xl border border-border bg-background/95 p-4 shadow-[0_24px_80px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl sm:inset-x-6 sm:bottom-6 sm:grid-cols-[1fr_auto] sm:items-end sm:p-6"
        >
          <div className="flex flex-col gap-2">
            <h2 id="cookie-consent-title" className="flex items-center gap-2 font-semibold">
              <Cookie className="size-4 text-sky" aria-hidden />
              Preferencias de cookies
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Guardamos tu decisión en una cookie. Si aceptás, Vercel Analytics medirá visitas; si elegís solo
              las necesarias, la analítica no se activa.
            </p>
            <a href="/cookies" className="w-fit text-sm text-sky underline underline-offset-4 hover:text-foreground">
              Política de cookies
            </a>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:min-w-44 sm:grid-cols-1">
            <button
              type="button"
              onClick={() => chooseConsent('accepted')}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-foreground px-2 text-xs font-semibold text-background transition-colors hover:bg-sky sm:px-5 sm:text-sm"
            >
              Aceptar analíticas
            </button>
            <button
              type="button"
              onClick={() => chooseConsent('rejected')}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-border px-2 text-xs font-medium text-foreground transition-colors hover:bg-secondary sm:px-5 sm:text-sm"
            >
              Solo necesarias
            </button>
          </div>
        </aside>
      )}
    </>
  )
}

export function CookieSettingsLink() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(SETTINGS_EVENT))}
      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      Preferencias de cookies
    </button>
  )
}
