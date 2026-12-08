'use client'

import { useEffect, useRef, useState } from 'react'
import { processSteps } from '@/lib/data/content'
import { cn } from '@/lib/utils'
import { Container, SectionHeading } from '@/components/primitives'

export function Process() {
  const listRef = useRef<HTMLOListElement>(null)
  const [reached, setReached] = useState(-1)

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = Number((e.target as HTMLElement).dataset.step)
            setReached((r) => Math.max(r, idx))
          }
        })
      },
      { rootMargin: '0px 0px -35% 0px', threshold: 0.4 },
    )
    Array.from(list.children).forEach((c) => observer.observe(c))
    return () => observer.disconnect()
  }, [])

  const progress = ((reached + 1) / processSteps.length) * 100

  return (
    <section id="proceso" aria-labelledby="proceso-title" className="relative overflow-hidden border-y border-border bg-night/30 py-20 sm:py-28">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          id="proceso-title"
          eyebrow="Proceso"
          title="De la primera conversación a tu tienda lista."
          description="Un proceso organizado y transparente para que sepas qué sucede en cada etapa de tu proyecto."
          align="center"
        />

        <div className="relative">
          <div aria-hidden className="absolute top-6 bottom-6 left-6 w-px bg-border lg:hidden">
            <div className="w-px bg-gradient-to-b from-sky to-brand transition-[height] duration-1000 ease-out" style={{ height: `${progress}%` }} />
          </div>
          <div aria-hidden className="absolute top-6 right-[10%] left-[10%] hidden h-px bg-border lg:block">
            <div className="h-px bg-gradient-to-r from-sky to-brand transition-[width] duration-1000 ease-out" style={{ width: `${Math.max(0, ((reached) / (processSteps.length - 1)) * 100)}%` }} />
          </div>

          <ol ref={listRef} className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
            {processSteps.map((step, i) => {
              const on = i <= reached
              return (
                <li key={step.title} data-step={i} className="flex gap-6 lg:flex-col lg:items-center lg:text-center">
                  <span
                    className={cn(
                      'relative z-10 inline-flex size-12 shrink-0 items-center justify-center rounded-full border font-heading text-sm font-bold transition-all duration-700',
                      on
                        ? 'border-sky bg-brand text-primary-foreground shadow-[0_0_0_6px_rgb(0_70_182/0.25)]'
                        : 'border-border bg-background text-muted-foreground',
                    )}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div
                    className={cn(
                      'flex flex-col gap-2 pt-2 transition-all duration-700 lg:pt-4',
                      on ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-50',
                    )}
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky">Paso {String(i + 1).padStart(2, '0')}</p>
                    <h3 className="text-xl font-bold">{step.title}</h3>
                    <p className="text-pretty text-[15px] leading-relaxed text-muted-foreground">{step.text}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </Container>
    </section>
  )
}
