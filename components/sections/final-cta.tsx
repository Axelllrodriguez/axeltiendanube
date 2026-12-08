import { BriefcaseBusiness, CalendarDays, Camera, Music2 } from 'lucide-react'
import { getFormUrl, siteConfig } from '@/lib/site-config'
import { Container, CtaLink } from '@/components/primitives'
import { Reveal } from '@/components/reveal'

const socialLinks = [
  { label: 'Instagram', href: siteConfig.links.instagram, Icon: Camera },
  { label: 'TikTok', href: siteConfig.links.tiktok, Icon: Music2 },
  { label: 'LinkedIn', href: siteConfig.links.linkedin, Icon: BriefcaseBusiness },
].filter((social) => social.href)

export function FinalCta() {
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="relative py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.25rem] border border-sky/25 bg-night px-6 py-16 text-center sm:px-12 sm:py-24">
            <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
            <div
              aria-hidden
              className="pointer-events-none absolute -top-1/2 left-1/2 h-[140%] w-[110%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(0_70_182/0.75),rgb(0_53_159/0.25)_50%,transparent)]"
            />
            <div aria-hidden className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-sky to-transparent" />

            <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-7">
              <h2 id="contacto-title" className="text-balance text-4xl font-extrabold leading-[1.05] sm:text-6xl">
                Tu próximo paso empieza acá.
              </h2>
              <p className="max-w-2xl text-pretty text-lg leading-relaxed text-foreground/80 sm:text-xl">
                Contame qué necesitás para tu negocio. Analicemos tu proyecto y encontremos la mejor manera de
                crear, mejorar o gestionar tu TiendaNube.
              </p>
              <div className="flex w-full flex-col justify-center gap-3 pt-2 sm:w-auto sm:flex-row">
                <CtaLink
                  href={getFormUrl()}
                  className="w-full bg-foreground text-background shadow-none hover:bg-sky hover:text-background sm:w-auto"
                >
                  Quiero empezar mi proyecto
                </CtaLink>
                <CtaLink
                  href={siteConfig.links.form}
                  variant="ghost"
                  icon={<CalendarDays className="size-4" aria-hidden />}
                  className="w-full sm:w-auto"
                >
                  Agendar una reunión
                </CtaLink>
              </div>
              <div className="flex flex-col items-center gap-3">
                <p className="text-sm text-foreground/70">También podés encontrarme en</p>
                <div className="flex flex-wrap justify-center gap-3">
                  {socialLinks.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors hover:border-sky/50 hover:bg-secondary"
                    >
                      <Icon className="size-4" aria-hidden />
                      {label}
                      <span className="sr-only">(se abre en una pestaña nueva)</span>
                    </a>
                  ))}
                </div>
              </div>
              <p className="text-sm text-foreground/70">Sin compromiso. Hablemos de tu negocio.</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
