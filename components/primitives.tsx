import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/reveal'

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-7xl px-5 sm:px-8', className)}>{children}</div>
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        'inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-sky',
        className,
      )}
    >
      <span aria-hidden className="h-px w-6 bg-sky" />
      {children}
    </p>
  )
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: {
  id?: string
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}) {
  return (
    <Reveal
      className={cn(
        'flex max-w-3xl flex-col gap-5',
        align === 'center' && 'mx-auto items-center text-center',
        className,
      )}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 id={id} className="text-balance text-4xl font-bold leading-[1.08] sm:text-5xl">{title}</h2>
      {description && (
        <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{description}</p>
      )}
    </Reveal>
  )
}

type CtaProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'ghost'
  external?: boolean
  className?: string
  icon?: ReactNode
}

export function CtaLink({ href, children, variant = 'primary', external, className, icon }: CtaProps) {
  const isExternal = external ?? href.startsWith('http')
  return (
    <a
      href={href}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        'group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky',
        variant === 'primary' &&
          'btn-shimmer relative overflow-hidden border border-white/10 bg-black text-white shadow-[0_10px_40px_-10px_rgb(0_0_0/0.8)] hover:bg-neutral-900 hover:shadow-[0_14px_50px_-10px_rgb(0_0_0/0.55)]',
        variant === 'ghost' &&
          'border border-border bg-surface text-foreground backdrop-blur hover:border-sky/50 hover:bg-secondary',
        className,
      )}
    >
      {children}
      {icon ?? (
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
      {isExternal && <span className="sr-only">(se abre en una pestaña nueva)</span>}
    </a>
  )
}

export function PlaceholderTag({ children = 'Ejemplo · reemplazar' }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-sky/50 bg-night/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-sky">
      <span aria-hidden className="size-1.5 rounded-full bg-sky" />
      {children}
    </span>
  )
}
