import { Check } from 'lucide-react'
import { trustItems } from '@/lib/data/content'
import { getStoreDomain, projects } from '@/lib/data/projects'
import { getFormUrl, siteConfig } from '@/lib/site-config'
import { Container, CtaLink, Eyebrow } from '@/components/primitives'
import { Reveal } from '@/components/reveal'
import { StoreMarquee, type MarqueeStore } from '@/components/effects/store-marquee'
import { Spotlight } from '@/components/effects/spotlight'
import { TiendanubeLogo } from '@/components/brand/tiendanube-logo'

const marqueeStores: MarqueeStore[] = projects
  .filter((p) => p.desktopImage)
  .map((p) => ({ name: p.brand, domain: getStoreDomain(p), image: p.desktopImage as string }))

export function Hero() {
  return (
    <section id="inicio" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20 sm:pt-32">
      <div aria-hidden className="absolute inset-0 -z-10">
        <StoreMarquee
          stores={marqueeStores}
          className="absolute -top-[25%] -right-[55%] h-[150%] w-[150%] opacity-50 sm:-right-[35%] md:opacity-70 lg:-right-[12%] lg:w-[95%] lg:opacity-90"
        />
        <div className="absolute inset-0 bg-background/75 lg:hidden" />
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,var(--background)_0%,rgb(5_7_13/0.94)_36%,rgb(5_7_13/0.35)_68%,rgb(5_7_13/0.55)_100%)] lg:block" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background to-transparent" />
      </div>
      <Spotlight className="-z-[5]" />

      <Container className="relative">
        <div className="flex max-w-2xl flex-col gap-8">
          <Reveal className="flex flex-col gap-5">
            <a
              href="https://www.tiendanube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-3 rounded-full border border-sky/25 bg-night/70 py-2 pr-4 pl-3 backdrop-blur transition-colors hover:border-sky/50"
            >
              <TiendanubeLogo className="size-7" />
              <span aria-hidden className="h-4 w-px bg-foreground/25" />
              <span className="text-sm font-semibold text-sky">Partner oficial</span>
              <span className="sr-only">(se abre en una pestaña nueva)</span>
            </a>
            <Eyebrow className="tracking-[0.16em]">Diseño y desarrollo ecommerce</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="text-balance text-[clamp(2rem,10vw,2.6rem)] font-extrabold leading-[1.03] sm:text-6xl lg:text-[4.2rem]">
              Tu negocio merece una tienda en TiendaNube{' '}
              <span className="bg-gradient-to-r from-sky to-foreground bg-clip-text text-transparent">
                a la altura de tu marca.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Diseño, desarrollo y optimizo tiendas en TiendaNube para que tu negocio tenga una
              presencia digital profesional, una experiencia de compra excepcional y las herramientas
              necesarias para crecer.
            </p>
          </Reveal>
          <Reveal delay={240} className="flex flex-col gap-3 sm:flex-row">
            <CtaLink href={getFormUrl('creacion')} className="w-full sm:w-auto">Quiero crear mi tienda</CtaLink>
            <CtaLink href={siteConfig.links.store} variant="ghost" className="w-full sm:w-auto">
              Ver paquetes
            </CtaLink>
          </Reveal>
          <Reveal delay={320}>
            <ul className="grid grid-cols-1 gap-x-6 gap-y-3 pt-2 sm:grid-cols-2">
              {trustItems.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-foreground/85">
                  <span className="inline-flex size-5 items-center justify-center rounded-full bg-brand/25 text-sky">
                    <Check className="size-3" strokeWidth={3} aria-hidden />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
