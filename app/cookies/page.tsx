import type { Metadata } from 'next'
import { CookieSettingsLink } from '@/components/cookie-consent'
import { Container, Eyebrow } from '@/components/primitives'

export const metadata: Metadata = {
  title: 'Política de cookies | Axel Rodríguez',
  description: 'Información sobre las cookies y las preferencias de analítica de este sitio.',
}

export default function CookiesPage() {
  return (
    <main className="min-h-screen py-24 sm:py-32">
      <Container>
        <div className="mx-auto flex max-w-3xl flex-col gap-7">
          <a href="/" className="w-fit text-sm text-sky transition-colors hover:text-foreground">
            Volver al inicio
          </a>
          <Eyebrow>Privacidad</Eyebrow>
          <h1 className="text-balance text-4xl font-bold leading-tight sm:text-5xl">Política de cookies</h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Este sitio guarda tu elección en una cookie propia llamada <code>axel-cookie-consent</code>.
            Se conserva durante 180 días para recordar si aceptaste o rechazaste la analítica.
          </p>

          <section className="flex flex-col gap-3">
            <h2 className="text-2xl font-semibold">Analítica opcional</h2>
            <p className="leading-relaxed text-muted-foreground">
              Vercel Analytics se activa únicamente si aceptás las cookies de analítica. Si elegís “Solo
              necesarias”, esa herramienta no se carga. Podés cambiar tu decisión en cualquier momento desde
              el enlace “Preferencias de cookies” al pie de página.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-2xl font-semibold">Cambiar tu decisión</h2>
            <p className="leading-relaxed text-muted-foreground">
              También podés borrar las cookies desde la configuración de tu navegador. Al volver al sitio,
              podrás elegir nuevamente.
            </p>
            <CookieSettingsLink />
          </section>
        </div>
      </Container>
    </main>
  )
}
