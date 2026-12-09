import Image from 'next/image'
import { Quote, UserRound } from 'lucide-react'
import { testimonials, type Testimonial } from '@/lib/data/testimonials'
import { Container, PlaceholderTag, SectionHeading } from '@/components/primitives'

function TestimonialCard({ t }: { t: Testimonial }) {
  if (t.type === 'video') {
    return (
      <figure className="w-[240px] shrink-0 overflow-hidden rounded-3xl border border-border bg-card transition-colors duration-300 hover:border-sky/40 sm:w-[260px]">
        <div className="aspect-[9/16] overflow-hidden bg-night">
          <iframe
            src={`https://player.vimeo.com/video/${t.videoId}?autoplay=1&muted=1&controls=1&playsinline=1`}
            title={`Testimonio en video de ${t.name}`}
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
            loading="lazy"
            className="size-full"
          />
        </div>
        <figcaption className="flex min-h-[88px] items-center gap-4 px-5 py-4">
          <span className="relative inline-flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-night text-sky ring-1 ring-sky/30">
            <UserRound className="size-5" aria-hidden />
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-semibold">{t.name}</span>
            <span className="truncate text-sm text-muted-foreground">Testimonio en video</span>
          </div>
        </figcaption>
      </figure>
    )
  }

  return (
    <figure className="flex h-full w-[320px] flex-col gap-5 rounded-3xl border border-border bg-card p-7 transition-colors duration-300 hover:border-sky/40 sm:w-[400px]">
      <div className="flex items-center justify-between">
        <Quote className="size-7 text-sky" aria-hidden />
        {t.placeholder && <PlaceholderTag>Reseña de ejemplo</PlaceholderTag>}
      </div>
      <blockquote className="flex-1 text-pretty leading-relaxed text-foreground/90">{t.quote}</blockquote>
      {t.screenshot && (
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border">
          <Image src={t.screenshot || '/placeholder.svg'} alt={`Captura de la reseña de ${t.name}`} fill sizes="400px" className="object-cover object-top" />
        </div>
      )}
      <figcaption className="flex items-center gap-4 border-t border-border pt-5">
        <span className="relative inline-flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-night text-sky ring-1 ring-sky/30">
          {t.avatar ? <Image src={t.avatar || '/placeholder.svg'} alt="" fill sizes="44px" className="object-cover" /> : <UserRound className="size-5" aria-hidden />}
        </span>
        <div className="flex min-w-0 flex-col">
          <span className="truncate font-semibold">{t.name}</span>
          <span className="truncate text-sm text-muted-foreground">
            {t.business} · {t.service}
          </span>
        </div>
      </figcaption>
    </figure>
  )
}

export function Testimonials() {
  return (
    <section aria-labelledby="testimonios-title" className="relative py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="testimonios-title"
          eyebrow="Testimonios"
          title="Lo que dicen quienes ya confiaron en mi trabajo."
          align="center"
        />
      </Container>
      <div
        aria-label="Testimonios de clientes. Desplazate horizontalmente para ver más."
        className="mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-5 sm:px-8 lg:mx-auto lg:max-w-7xl lg:px-6"
        role="region"
        tabIndex={0}
      >
        {testimonials.map((t, i) => (
          <div key={t.type === 'video' ? t.videoId : `${t.name}-${i}`} className="snap-start">
            <TestimonialCard t={t} />
          </div>
        ))}
      </div>
    </section>
  )
}
