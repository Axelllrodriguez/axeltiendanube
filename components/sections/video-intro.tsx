'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Play } from 'lucide-react'
import { siteConfig } from '@/lib/site-config'
import { Container, CtaLink, PlaceholderTag, SectionHeading } from '@/components/primitives'
import { Reveal } from '@/components/reveal'

export function VideoIntro() {
  const { video } = siteConfig
  const [playing, setPlaying] = useState(false)
  const hasVideo = video.type !== 'none' && Boolean(video.src)

  return (
    <section aria-labelledby="video-title" className="relative py-20 sm:py-28">
      <Container className="flex flex-col gap-12">
        <div className="grid items-end gap-6 lg:grid-cols-2">
          <SectionHeading
            id="video-title"
            eyebrow="Presentación"
            title="Detrás de cada tienda, hay una estrategia."
          />
          <Reveal delay={100}>
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground lg:ml-auto">
              Conocé cómo trabajo, qué puedo hacer por tu negocio y cómo podemos transformar tu presencia
              digital en una experiencia de compra profesional.
            </p>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="relative aspect-video overflow-hidden rounded-3xl border border-border bg-night shadow-[0_40px_140px_-40px_rgb(0_70_182/0.7)]">
            {hasVideo && playing ? (
              video.type === 'mp4' ? (
                <video src={video.src} poster={video.cover} controls autoPlay playsInline className="size-full object-cover">
                  <track kind="captions" />
                </video>
              ) : (
                <iframe
                  src={`${video.src}${video.src.includes('?') ? '&' : '?'}autoplay=1`}
                  title="Video de presentación de Axel Rodríguez"
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  className="size-full"
                />
              )
            ) : (
              <>
                <Image
                  src={video.cover}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 1216px, 100vw"
                  className="object-cover opacity-70"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-6 text-center">
                  {hasVideo ? (
                    <button
                      type="button"
                      onClick={() => setPlaying(true)}
                      className="group inline-flex size-20 items-center justify-center rounded-full bg-brand text-primary-foreground ring-8 ring-brand/25 transition-all duration-300 hover:scale-105 hover:ring-sky/30 sm:size-24"
                    >
                      <Play className="ml-1 size-8 fill-current" aria-hidden />
                      <span className="sr-only">Reproducir video de presentación</span>
                    </button>
                  ) : (
                    <>
                      <span
                        aria-hidden
                        className="inline-flex size-20 items-center justify-center rounded-full border border-foreground/20 bg-foreground/10 backdrop-blur-md sm:size-24"
                      >
                        <Play className="ml-1 size-8 fill-current opacity-80" />
                      </span>
                      <PlaceholderTag>Video en preparación</PlaceholderTag>
                    </>
                  )}
                </div>
                {!hasVideo && (
                  <div className="absolute inset-x-0 bottom-0 hidden items-center justify-between gap-4 p-6 sm:flex sm:p-8">
                    <p className="max-w-md text-sm leading-relaxed text-foreground/80">
                      Muy pronto, un video donde te cuento quién soy y cómo trabajo. Mientras tanto, hablemos en
                      una reunión.
                    </p>
                    <CtaLink href={siteConfig.links.form} variant="ghost" className="shrink-0">
                      Agendar una reunión
                    </CtaLink>
                  </div>
                )}
              </>
            )}
          </div>
        </Reveal>
        {!hasVideo && (
          <div className="flex flex-col gap-4 sm:hidden">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Muy pronto, un video donde te cuento quién soy y cómo trabajo. Mientras tanto, hablemos en una
              reunión.
            </p>
            <CtaLink href={siteConfig.links.form} variant="ghost">
              Agendar una reunión
            </CtaLink>
          </div>
        )}
      </Container>
    </section>
  )
}
