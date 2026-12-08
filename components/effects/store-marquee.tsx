import type { CSSProperties } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
export type MarqueeStore = { name: string; domain: string; image: string }

const COLUMNS = 4
const MIN_PER_COLUMN = 5
const durations = ['46s', '58s', '50s', '62s']

function rotate<T>(list: T[], by: number) {
  const n = by % list.length
  return [...list.slice(n), ...list.slice(0, n)]
}

/** Repite la lista hasta tener suficientes tiendas para llenar cada columna. */
function fill<T>(list: T[], min: number) {
  const out = [...list]
  while (out.length < min) out.push(...list)
  return out
}

function StoreShot({ store, loading = 'lazy' }: { store: MarqueeStore; loading?: 'eager' | 'lazy' }) {
  return (
    <div className="mb-5 overflow-hidden rounded-xl border border-foreground/10 bg-background shadow-[0_30px_60px_-25px_rgb(0_0_0/0.9)]">
      <div className="flex items-center gap-1.5 border-b border-foreground/10 px-3 py-2">
        <span className="size-1.5 rounded-full bg-foreground/20" />
        <span className="size-1.5 rounded-full bg-foreground/20" />
        <span className="size-1.5 rounded-full bg-foreground/20" />
        <span className="ml-2 truncate text-[10px] text-muted-foreground">{store.domain}</span>
      </div>
      <Image
        src={store.image || '/placeholder.svg'}
        alt=""
        width={768}
        height={512}
        sizes="320px"
        loading={loading}
        className="aspect-[3/2] w-full object-cover object-top"
      />
    </div>
  )
}

/** Marquesina 3D de tiendas (inspirada en "3D Marquee" de 21st.dev). Decorativa. */
export function StoreMarquee({ stores: input, className }: { stores: MarqueeStore[]; className?: string }) {
  if (input.length === 0) return null
  const stores = fill(input, MIN_PER_COLUMN)
  return (
    <div aria-hidden className={cn('pointer-events-none [perspective:1400px]', className)}>
      <div
        className="grid h-full w-full grid-cols-4 gap-5"
        style={{ transform: 'rotateX(48deg) rotateZ(-32deg) translateZ(0)', transformStyle: 'preserve-3d' }}
      >
        {Array.from({ length: COLUMNS }).map((_, c) => {
          const column = rotate(stores, c * 2)
          return (
            <div key={c} className={cn('overflow-hidden', c % 2 === 1 && 'pt-24')}>
              <div
                className={cn('animate-marquee-y', c % 2 === 1 && 'marquee-reverse')}
                style={{ '--duration': durations[c] } as CSSProperties}
              >
                {[...column, ...column].map((store, i) => (
                  <StoreShot
                    key={`${store.image}-${i}`}
                    store={store}
                    loading={c < 2 && i < 2 ? 'eager' : 'lazy'}
                  />
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
