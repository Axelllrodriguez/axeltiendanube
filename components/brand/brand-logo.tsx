import { cn } from '@/lib/utils'

const LOGO_SRC = '/brand/logo-axel-rodriguez.png'
const SOURCE = { width: 1536, height: 1024 }

/*
 * The original PNG includes generous transparent padding plus the Partner badge.
 * Instead of editing the file, each variant shows a region of it through a clipping
 * window, keeping the original proportions intact.
 */
const REGIONS = {
  full: { x: 70, y: 285, w: 1400, h: 480 },
  wordmark: { x: 80, y: 290, w: 1385, h: 310 },
  badge: { x: 350, y: 618, w: 880, h: 140 },
} as const

type Variant = keyof typeof REGIONS

export function BrandLogo({
  variant = 'wordmark',
  className,
  alt = 'Axel Rodríguez — TiendaNube',
}: {
  variant?: Variant
  className?: string
  alt?: string
}) {
  const r = REGIONS[variant]
  return (
    <span
      className={cn('relative block overflow-hidden', className)}
      style={{ aspectRatio: `${r.w} / ${r.h}` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={LOGO_SRC}
        alt={alt}
        width={SOURCE.width}
        height={SOURCE.height}
        decoding="async"
        className="absolute max-w-none"
        style={{
          width: `${(SOURCE.width / r.w) * 100}%`,
          left: `${(-r.x / r.w) * 100}%`,
          top: `${(-r.y / r.h) * 100}%`,
        }}
      />
    </span>
  )
}
