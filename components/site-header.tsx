'use client'

import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { navItems } from '@/lib/data/content'
import { getFormUrl, siteConfig } from '@/lib/site-config'
import { BrandLogo } from '@/components/brand/brand-logo'
import { Container, CtaLink } from '@/components/primitives'

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState('')
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids])
  return active
}

const sectionIds = navItems.map((i) => i.href.slice(1))

/** Navbar flotante con indicador "tubelight" (inspirada en "Tubelight Navbar" de 21st.dev). */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        open ? 'bg-background' : scrolled ? 'bg-background/70 backdrop-blur-xl' : 'bg-transparent',
      )}
    >
      <Container className={cn('flex items-center justify-between gap-4 transition-all duration-500', scrolled ? 'h-16' : 'h-20')}>
        <a href="#inicio" aria-label="Axel Rodríguez — volver al inicio" className="shrink-0">
          <BrandLogo variant="wordmark" className="h-9 sm:h-10" alt="" />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-0.5 rounded-full border border-border bg-background/60 p-1 shadow-[0_10px_40px_-20px_rgb(0_70_182/0.7)] backdrop-blur-xl">
            {navItems.map((item) => {
              const isActive = active === item.href.slice(1)
              return (
                <li key={item.href} className="relative">
                  <a
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'relative block rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
                      isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-tubelight"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-secondary"
                      >
                        <span className="absolute -top-1 left-1/2 h-1 w-8 -translate-x-1/2 rounded-t-full bg-sky">
                          <span className="absolute -top-2 -left-2 h-6 w-12 rounded-full bg-sky/25 blur-md" />
                          <span className="absolute -top-1 left-1 h-5 w-6 rounded-full bg-sky/30 blur-sm" />
                        </span>
                      </motion.span>
                    )}
                    <span className="relative">{item.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={siteConfig.links.store}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Tienda de paquetes (se abre en una pestaña nueva)"
            className="hidden size-11 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-sky/50 hover:text-sky sm:inline-flex"
          >
            <ShoppingBag className="size-4" aria-hidden />
          </a>
          <CtaLink href={getFormUrl()} className="hidden min-h-11 px-5 text-sm sm:inline-flex">
            Quiero mi tienda
          </CtaLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:bg-secondary lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </Container>

      <div
        id="mobile-menu"
        hidden={!open}
        className={cn(
          'overflow-y-auto border-t border-border bg-background lg:hidden',
          scrolled ? 'h-[calc(100dvh-4rem)]' : 'h-[calc(100dvh-5rem)]',
        )}
      >
        <Container className="flex flex-col gap-8 py-8">
          <nav aria-label="Móvil">
            <ul className="flex flex-col">
              {navItems.map((item) => (
                <li key={item.href} className="border-b border-border">
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center py-4 font-heading text-2xl font-semibold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col gap-3">
            <CtaLink href={getFormUrl()} className="w-full">
              Quiero mi TiendaNube
            </CtaLink>
            <CtaLink href={siteConfig.links.store} variant="ghost" className="w-full">
              Ver paquetes
            </CtaLink>
          </div>
        </Container>
      </div>
    </header>
  )
}
