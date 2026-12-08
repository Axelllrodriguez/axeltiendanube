'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

/** Luz que sigue al cursor dentro del contenedor padre (inspirado en "Spotlight" de 21st.dev). */
export function Spotlight({ className, size = 640 }: { className?: string; size?: number }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    const parent = el?.parentElement
    if (!el || !parent) return
    const onMove = (e: PointerEvent) => {
      const r = parent.getBoundingClientRect()
      el.style.setProperty('--x', `${e.clientX - r.left}px`)
      el.style.setProperty('--y', `${e.clientY - r.top}px`)
      el.style.opacity = '1'
    }
    const onLeave = () => {
      el.style.opacity = '0'
    }
    parent.addEventListener('pointermove', onMove)
    parent.addEventListener('pointerleave', onLeave)
    return () => {
      parent.removeEventListener('pointermove', onMove)
      parent.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn('pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500', className)}
      style={{
        background: `radial-gradient(${size}px circle at var(--x, 50%) var(--y, 50%), rgb(112 168 255 / 0.14), transparent 45%)`,
      }}
    />
  )
}
