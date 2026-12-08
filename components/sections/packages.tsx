import { ShoppingBag } from 'lucide-react'
import { packageSteps } from '@/lib/data/content'
import { getFormUrl, siteConfig } from '@/lib/site-config'
import { Container, CtaLink, Eyebrow } from '@/components/primitives'
import { Reveal } from '@/components/reveal'
import { Spotlight } from '@/components/effects/spotlight'

export function Packages() {
  const storeHost = new URL(siteConfig.links.store).host

  return (
    <section id="paquetes" aria-labelledby="paquetes-title" className="relative py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2rem] border border-sky/20 bg-gradient-to-br from-night via-background to-background p-7 sm:p-12 lg:p-16">
            <span aria-hidden className="beam-line absolute inset-x-0 top-0 h-px" />
            <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_65%)]" />
            <Spotlight className="-z-10" size={520} />

            <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center">
              <div className="flex flex-col gap-6">
                <Eyebrow>Paquetes</Eyebrow>
                <h2 id="paquetes-title" className="text-balance text-4xl font-bold leading-[1.08] sm:text-5xl">
                  Elegí tu paquete y pagalo online.
                </h2>
                <p className="max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
                  Todos mis paquetes están publicados en mi tienda oficial de TiendaNube. Elegís el que mejor se
                  adapta a tu negocio, lo pagás con el medio que prefieras y empezamos a trabajar.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <CtaLink href={siteConfig.links.store}>Ver paquetes y precios</CtaLink>
                  <CtaLink href={getFormUrl()} variant="ghost">
                    Prefiero agendar una llamada
                  </CtaLink>
                </div>
                <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                  <ShoppingBag className="size-4 text-sky" aria-hidden />
                  {storeHost}
                </p>
              </div>

              <ol className="flex flex-col gap-3">
                {packageSteps.map((step, i) => (
                  <li
                    key={step.title}
                    className="flex gap-5 rounded-2xl border border-border bg-background/60 p-5 backdrop-blur sm:p-6"
                  >
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-sky/30 bg-brand/20 font-heading text-sm font-bold text-sky">
                      {i + 1}
                    </span>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-lg font-bold">{step.title}</h3>
                      <p className="text-pretty leading-relaxed text-muted-foreground">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
