import { MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '@/lib/site-config'

export function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp (se abre en una pestaña nueva)"
      className="group fixed right-4 bottom-4 z-40 inline-flex size-12 items-center justify-center rounded-full bg-brand text-sm font-semibold text-primary-foreground shadow-[0_14px_40px_-8px_rgb(0_70_182/0.9)] ring-1 ring-sky/40 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-deep sm:right-7 sm:bottom-7 sm:size-auto sm:h-14 sm:gap-2 sm:pr-5 sm:pl-4"
    >
      <MessageCircle className="size-6" aria-hidden />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}
