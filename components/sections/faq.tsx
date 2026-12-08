'use client'

import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { faqs } from '@/lib/data/content'
import { siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'
import { Container, CtaLink, SectionHeading } from '@/components/primitives'
import { Reveal } from '@/components/reveal'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="flex flex-col gap-8 lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="faq-title" eyebrow="Preguntas frecuentes" title="Lo que suelen preguntarme." />
          <Reveal delay={100} className="flex flex-col gap-4">
            <p className="leading-relaxed text-muted-foreground">¿Tenés otra duda? Conversemos en una reunión breve.</p>
            <CtaLink href={siteConfig.links.form} variant="ghost" className="w-fit">
              Agendar una reunión
            </CtaLink>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <ul className="flex flex-col border-t border-border">
            {faqs.map((item, i) => {
              const isOpen = open === i
              const btnId = `${baseId}-q-${i}`
              const panelId = `${baseId}-a-${i}`
              return (
                <li key={item.q} className="border-b border-border">
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-semibold transition-colors hover:text-sky sm:text-xl"
                    >
                      <span className="text-pretty">{item.q}</span>
                      <span
                        className={cn(
                          'inline-flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                          isOpen ? 'rotate-45 border-sky bg-brand text-primary-foreground' : 'border-border text-muted-foreground group-hover:border-sky/50',
                        )}
                      >
                        <Plus className="size-4" aria-hidden />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={cn('grid transition-[grid-template-rows] duration-500 ease-out', isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}
                  >
                    <div className="overflow-hidden" inert={!isOpen}>
                      <p className="max-w-2xl pb-6 text-pretty leading-relaxed text-muted-foreground">{item.a}</p>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </Container>
    </section>
  )
}
