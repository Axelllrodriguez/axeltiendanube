import { LayoutTemplate, Sparkles, PackageOpen, RefreshCcw, ArrowUpRight, type LucideIcon } from 'lucide-react'
import { services } from '@/lib/data/services'
import { getFormUrl, siteConfig, type ServiceKey } from '@/lib/site-config'
import { cn } from '@/lib/utils'
import { Container, SectionHeading } from '@/components/primitives'
import { Reveal } from '@/components/reveal'
import { GlowCard } from '@/components/effects/glow-card'

const icons: Record<ServiceKey, LucideIcon> = {
  creacion: LayoutTemplate,
  optimizacion: Sparkles,
  gestion: PackageOpen,
  mantenimiento: RefreshCcw,
}

function ServiceGraphic({ kind }: { kind: ServiceKey }) {
  if (kind === 'creacion') {
    return (
      <div aria-hidden className="grid h-24 grid-cols-3 gap-2">
        <div className="col-span-3 rounded-md border border-dashed border-sky/40" />
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-8 rounded-md border border-dashed border-sky/30" />
        ))}
      </div>
    )
  }
  if (kind === 'optimizacion') {
    return (
      <div aria-hidden className="flex h-24 items-end gap-2">
        <div className="flex h-full flex-1 flex-col gap-1.5 rounded-md bg-secondary p-2 opacity-60">
          <span className="h-2 w-1/2 rounded bg-foreground/20" />
          <span className="h-full rounded bg-foreground/10" />
        </div>
        <ArrowUpRight className="mb-8 size-5 shrink-0 text-sky" />
        <div className="flex h-full flex-1 flex-col gap-1.5 rounded-md bg-gradient-to-br from-brand to-night p-2 ring-1 ring-sky/40">
          <span className="h-2 w-1/2 rounded bg-foreground/60" />
          <span className="h-full rounded bg-foreground/15" />
        </div>
      </div>
    )
  }
  if (kind === 'gestion') {
    return (
      <ul aria-hidden className="flex h-24 flex-col justify-between">
        {['Precio actualizado', 'Imágenes cargadas', 'Categoría asignada'].map((t) => (
          <li key={t} className="flex items-center gap-2 rounded-md bg-secondary px-2.5 py-1.5 text-[11px] text-foreground/80">
            <span className="size-1.5 rounded-full bg-sky" />
            {t}
          </li>
        ))}
      </ul>
    )
  }
  return (
    <div aria-hidden className="flex h-24 items-center gap-1.5">
      {Array.from({ length: 12 }).map((_, i) => (
        <span
          key={i}
          className={cn('h-full flex-1 rounded-sm', i % 3 === 2 ? 'bg-brand' : 'bg-secondary')}
          style={{ height: `${40 + ((i * 37) % 60)}%` }}
        />
      ))}
    </div>
  )
}

export function Services() {
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="relative py-20 sm:py-28">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          id="servicios-title"
          eyebrow="Servicios"
          title="Soluciones para cada etapa de tu ecommerce."
          description="Desde la creación de tu primera tienda hasta la gestión y optimización de un ecommerce en funcionamiento. Me encargo de que tengas una tienda profesional y preparada para acompañar el crecimiento de tu negocio."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {services.map((s, i) => {
            const Icon = icons[s.key]
            const featured = i === 0
            return (
              <Reveal key={s.key} delay={i * 80} className="h-full">
                <GlowCard className="h-full">
                <article
                  className={cn(
                    'group relative flex h-full flex-col gap-8 p-7 sm:p-9',
                    featured ? 'bg-gradient-to-br from-brand-deep/60 via-night/70 to-background' : 'bg-card',
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex size-12 items-center justify-center rounded-2xl border border-sky/25 bg-brand/20 text-sky transition-colors duration-500 group-hover:bg-brand group-hover:text-primary-foreground">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="font-heading text-sm font-semibold text-muted-foreground">
                      {s.number} — {s.label}
                    </span>
                  </div>
                  <ServiceGraphic kind={s.key} />
                  <div className="flex flex-1 flex-col gap-3">
                    <h3 className="text-balance text-2xl font-bold leading-tight sm:text-[1.7rem]">{s.title}</h3>
                    <p className="text-pretty leading-relaxed text-muted-foreground">{s.description}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    <a
                      href={getFormUrl(s.key)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-2 border-b border-sky/40 pb-1 text-[15px] font-semibold text-sky transition-colors hover:border-sky hover:text-foreground"
                    >
                      {s.cta}
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                      <span className="sr-only">(se abre en una pestaña nueva)</span>
                    </a>
                    <a
                      href={siteConfig.links.store}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-2 pb-1 text-[15px] font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                      Ver paquetes
                      <span className="sr-only">(se abre en una pestaña nueva)</span>
                    </a>
                  </div>
                </article>
                </GlowCard>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
