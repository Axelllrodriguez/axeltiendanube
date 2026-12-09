import type { CSSProperties } from 'react'
import Image from 'next/image'
import { Quote, Sparkles, UserRound } from 'lucide-react'
import { testimonials, type Testimonial } from '@/lib/data/testimonials'
import { cn } from '@/lib/utils'
import { Container, PlaceholderTag, SectionHeading } from '@/components/primitives'

function TextTestimonialCard({ t }: { t: Extract<Testimonial, { type: 'text' }> }) {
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

function VideoTestimonialCard({ t }: { t: Extract<Testimonial, { type: 'video' }> }) {
  return (
    <figure className="overflow-hidden rounded-3xl border border-border bg-card transition-colors duration-300 hover:border-sky/40">
      <div className="aspect-[9/16] overflow-hidden bg-night">
        <iframe
          src={`https://player.vimeo.com/video/${t.videoId}?autoplay=1&muted=1&playsinline=1`}
          title={`Testimonio en video de ${t.name}`}
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
          loading="lazy"
          className="size-full"
        />
      </div>
      <figcaption className="flex min-h-[76px] items-center gap-3 px-4 py-3">
        <UserRound className="size-5 shrink-0 text-sky" aria-hidden />
        <div className="flex min-w-0 flex-col">
          <span className="truncate font-semibold">{t.name}</span>
          <span className="truncate text-sm text-muted-foreground">Testimonio en video</span>
        </div>
      </figcaption>
    </figure>
  )
}

function NextTestimonialCard() {
  return (
    <div className="flex flex-col overflow-hidden rounded-3xl border border-dashed border-sky/40 bg-card/60">
      <div className="flex aspect-[9/16] flex-col items-center justify-center gap-5 bg-[radial-gradient(ellipse_at_center,rgb(0_70_182/0.18),transparent_70%)] px-5 text-center">
        <span className="inline-flex size-14 items-center justify-center rounded-full border border-sky/30 bg-sky/10 text-sky">
          <Sparkles className="size-6" aria-hidden />
        </span>
        <p className="max-w-[12rem] text-balance font-heading text-xl font-semibold leading-snug sm:text-2xl">
          El próximo podés ser vos
        </p>
      </div>
      <div className="flex min-h-[76px] items-center justify-center px-4 py-3 text-center text-sm text-muted-foreground">
        Tu historia puede inspirar a otros
      </div>
    </div>
  )
}

function MarqueeRow({
  items,
  reverse,
  duration,
  hidden,
}: {
  items: Extract<Testimonial, { type: 'text' }>[]
  reverse?: boolean
  duration: string
  hidden?: boolean
}) {
  const copies = 4
  return (
    <div className="marquee-track flex overflow-hidden" aria-hidden={hidden || undefined}>
      <div
        className={cn('animate-marquee-x flex w-max', reverse && 'marquee-reverse')}
        style={{ '--duration': duration } as CSSProperties}
      >
        {Array.from({ length: copies }).map((_, copy) => (
          <ul key={copy} aria-hidden={hidden || copy > 0 || undefined} className="flex">
            {items.map((t, i) => (
              <li key={i} className="mr-5">
                <TextTestimonialCard t={t} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

export function Testimonials() {
  const videoTestimonials = testimonials.filter(
    (t): t is Extract<Testimonial, { type: 'video' }> => t.type === 'video',
  )
  const textTestimonials = testimonials.filter(
    (t): t is Extract<Testimonial, { type: 'text' }> => t.type === 'text',
  )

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
      <div className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-4 px-6 sm:gap-5 lg:grid-cols-4">
        {videoTestimonials.map((t) => (
          <VideoTestimonialCard key={t.videoId} t={t} />
        ))}
        <NextTestimonialCard />
        <NextTestimonialCard />
      </div>
      <div className="mt-14 flex flex-col gap-5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <MarqueeRow items={textTestimonials} duration="60s" />
        <MarqueeRow items={[...textTestimonials].reverse()} duration="70s" reverse hidden />
      </div>
    </section>
  )
}
