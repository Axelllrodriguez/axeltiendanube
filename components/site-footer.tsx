import { ArrowUpRight, CalendarDays, MessageCircle } from 'lucide-react'
import { getFormUrl, getWhatsAppUrl, siteConfig } from '@/lib/site-config'
import { BrandLogo } from '@/components/brand/brand-logo'
import { Container, CtaLink } from '@/components/primitives'
import { CookieSettingsLink } from '@/components/cookie-consent'

const nav = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Paquetes', href: '#paquetes' },
  { label: 'Tienda de paquetes', href: siteConfig.links.store },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Preguntas frecuentes', href: '#faq' },
  { label: 'Contacto', href: '#contacto' },
]

const serviceLinks = [
  { label: 'Creación de tiendas', href: getFormUrl('creacion') },
  { label: 'Optimización', href: getFormUrl('optimizacion') },
  { label: 'Gestión de tiendas', href: getFormUrl('gestion') },
  { label: 'Mantenimiento', href: getFormUrl('mantenimiento') },
]

const socials = [
  { label: 'TikTok', handle: '@axeltiendanube', href: siteConfig.links.tiktok },
  { label: 'Instagram', handle: 'Instagram', href: siteConfig.links.instagram },
  { label: 'LinkedIn', handle: 'LinkedIn', href: siteConfig.links.linkedin },
].filter((s) => s.href)

// Agregá acá tus páginas legales cuando existan, ej: { label: 'Privacidad', href: '/privacidad' }
const legalLinks: { label: string; href: string }[] = []

function ColumnTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{children}</h2>
}

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative border-t border-border bg-[linear-gradient(to_bottom,transparent,rgb(6_6_80/0.35))]">
      <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="flex flex-col gap-6">
          <BrandLogo variant="full" className="w-64 max-w-full" alt="Axel Rodríguez — TiendaNube Partner" />
          <p className="max-w-xs leading-relaxed text-muted-foreground">{siteConfig.description}</p>
        </div>

        <nav aria-label="Pie de página" className="flex flex-col gap-5">
          <ColumnTitle>Navegación</ColumnTitle>
          <ul className="flex flex-col gap-3">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="text-foreground/85 transition-colors hover:text-sky">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-5">
          <ColumnTitle>Servicios</ColumnTitle>
          <ul className="flex flex-col gap-3">
            {serviceLinks.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-foreground/85 transition-colors hover:text-sky">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <ColumnTitle>Redes</ColumnTitle>
          <ul className="flex flex-col gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-foreground/85 transition-colors hover:text-sky"
                >
                  <span className="font-medium">{s.label}</span>
                  <span className="text-sm text-muted-foreground">{s.handle !== s.label ? s.handle : ''}</span>
                  <ArrowUpRight className="size-3.5 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-5">
          <ColumnTitle>Contacto</ColumnTitle>
          <p className="leading-relaxed text-muted-foreground">Escribime o completá el formulario para agendar una llamada.</p>
          <div className="flex flex-col gap-3">
            <CtaLink href={getWhatsAppUrl()} icon={<MessageCircle className="size-4" aria-hidden />}>
              Escribir por WhatsApp
            </CtaLink>
            <CtaLink href={siteConfig.links.form} variant="ghost" icon={<CalendarDays className="size-4" aria-hidden />}>
              Agendar una reunión
            </CtaLink>
          </div>
        </div>
      </Container>

      <div className="border-t border-border">
        <Container className="flex flex-col gap-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} Axel Rodríguez. Desarrollado por Axel Rodríguez | TiendaNube Partner.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="/cookies" className="transition-colors hover:text-foreground">
              Política de cookies
            </a>
            <CookieSettingsLink />
            {legalLinks.length > 0 && (
              <ul className="flex gap-5">
                {legalLinks.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="hover:text-foreground">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Container>
      </div>
    </footer>
  )
}
