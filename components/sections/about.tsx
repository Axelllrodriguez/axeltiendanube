import Image from 'next/image'
import { Camera } from 'lucide-react'
import { getFormUrl } from '@/lib/site-config'
import { BrandLogo } from '@/components/brand/brand-logo'
import { Container, CtaLink, Eyebrow, PlaceholderTag } from '@/components/primitives'
import { Reveal } from '@/components/reveal'

const PHOTO_SRC = '/images/axel-rodriguez.png'

export function About() {
  return (
    <section id="sobre-mi" aria-labelledby="sobre-mi-title" className="relative overflow-x-clip py-20 sm:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-md">
          <div aria-hidden className="absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgb(0_70_182/0.45),transparent)]" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border bg-night">
            {PHOTO_SRC ? (
              <Image src={PHOTO_SRC} alt="Axel Rodríguez, TiendaNube Partner" fill sizes="(min-width: 1024px) 448px, 90vw" className="object-cover" />
            ) : (
              <div className="flex size-full flex-col items-center justify-center gap-4 bg-[repeating-linear-gradient(135deg,rgb(255_255_255/0.025)_0_12px,transparent_12px_24px)] p-8 text-center">
                <Camera className="size-8 text-sky" aria-hidden />
                <PlaceholderTag>Fotografía profesional</PlaceholderTag>
                <p className="max-w-[16rem] text-sm leading-relaxed text-muted-foreground">
                  Espacio reservado para tu foto. Formato vertical recomendado 4:5.
                </p>
              </div>
            )}
          </div>
          <div className="absolute -bottom-6 left-1/2 w-[85%] -translate-x-1/2 rounded-2xl border border-border bg-background/85 px-5 py-4 backdrop-blur-xl">
            <BrandLogo variant="badge" alt="TiendaNube Partner" />
          </div>
        </Reveal>

        <div className="flex flex-col gap-7 pt-6 lg:pt-0">
          <Reveal>
            <Eyebrow>Sobre mí</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2 id="sobre-mi-title" className="text-balance text-4xl font-bold leading-[1.08] sm:text-5xl">
              Hola, soy <span className="text-sky">Axel Rodríguez.</span>
            </h2>
          </Reveal>
          <Reveal delay={160} className="flex flex-col gap-5 text-lg leading-relaxed text-muted-foreground">
            <p className="text-pretty text-foreground/90">
              Soy TiendaNube Partner y me especializo en diseñar, desarrollar y gestionar tiendas en TiendaNube.
            </p>
            <p className="text-pretty">
              Trabajo junto a emprendedores y empresas que buscan profesionalizar su negocio, construir una
              presencia digital sólida y ofrecer mejores experiencias de compra.
            </p>
            <p className="text-pretty">
              Mi enfoque combina diseño, estrategia y tecnología para crear tiendas que representen la
              identidad de cada marca y estén preparadas para crecer.
            </p>
          </Reveal>
          <Reveal delay={240} className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border pt-7">
            <CtaLink href={getFormUrl()}>Hablemos de tu proyecto</CtaLink>
            <ul className="flex gap-6 text-sm font-medium text-foreground/80">
              <li>Diseño</li>
              <li aria-hidden className="text-sky">/</li>
              <li>Estrategia</li>
              <li aria-hidden className="text-sky">/</li>
              <li>Tecnología</li>
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
