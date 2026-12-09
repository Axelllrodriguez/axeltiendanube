'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { BrandLogo } from '@/components/brand/brand-logo'

export function SitePreloader() {
  const [visible, setVisible] = useState(true)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(false)
      return
    }

    const leaveTimer = window.setTimeout(() => setLeaving(true), 3200)
    const removeTimer = window.setTimeout(() => setVisible(false), 3700)

    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(removeTimer)
    }
  }, [])

  if (!visible) return null

  return (
    <div
      role="status"
      aria-label="Cargando el sitio de Axel Rodríguez, TiendaNube Partner"
      className={`site-preloader${leaving ? ' site-preloader--leaving' : ''}`}
    >
      <div aria-hidden="true" className="site-preloader__grid" />
      <div aria-hidden="true" className="site-preloader__glow" />
      <div className="site-preloader__content">
        <div className="site-preloader__mark-wrap">
          <span aria-hidden="true" className="site-preloader__orbit" />
          <Image
            src="/brand/tiendanube-icon.jpg"
            alt=""
            aria-hidden="true"
            width={900}
            height={900}
            priority
            className="site-preloader__mark"
          />
        </div>
        <span aria-hidden="true" className="site-preloader__divider" />
        <BrandLogo variant="full" className="site-preloader__axel" alt="" />
        <p className="site-preloader__caption">Diseño y desarrollo ecommerce</p>
        <span aria-hidden="true" className="site-preloader__progress">
          <span />
        </span>
      </div>
      <span className="sr-only">Cargando la página</span>
    </div>
  )
}
