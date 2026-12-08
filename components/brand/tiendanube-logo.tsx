import Image from 'next/image'
import { cn } from '@/lib/utils'

export function TiendanubeLogo({ className, alt = 'TiendaNube' }: { className?: string; alt?: string }) {
  return (
    <Image
      src="/brand/tiendanube-icon.jpg"
      alt={alt}
      width={900}
      height={900}
      className={cn('size-7 rounded-md select-none', className)}
    />
  )
}
