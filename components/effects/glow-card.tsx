'use client'

import type { CSSProperties, PointerEvent, ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Card con borde luminoso que sigue al cursor (inspirada en "Glowing Effect" de 21st.dev). */
export function GlowCard({ children, className }: { children: ReactNode; className?: string }) {
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  return (
    <div
      onPointerMove={onMove}
      className={cn('group/glow relative rounded-3xl bg-border p-px', className)}
      style={{ '--x': '50%', '--y': '0%' } as CSSProperties}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/glow:opacity-100"
        style={{ background: 'radial-gradient(380px circle at var(--x) var(--y), rgb(112 168 255 / 0.95), transparent 42%)' }}
      />
      <div className="relative h-full overflow-hidden rounded-[inherit] bg-background">
        {children}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/glow:opacity-100"
          style={{ background: 'radial-gradient(520px circle at var(--x) var(--y), rgb(0 70 182 / 0.16), transparent 45%)' }}
        />
      </div>
    </div>
  )
}
