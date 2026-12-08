import Image from 'next/image'
import {
  Clock,
  LayoutDashboard,
  CreditCard,
  Truck,
  MonitorSmartphone,
  Share2,
  BadgePercent,
  LineChart,
  TrendingUp,
} from 'lucide-react'
import { benefits } from '@/lib/data/content'
import { Container, SectionHeading } from '@/components/primitives'
import { Reveal } from '@/components/reveal'

const icons = [Clock, LayoutDashboard, CreditCard, Truck, MonitorSmartphone, Share2, BadgePercent, LineChart, TrendingUp]

export function Benefits() {
  return (
    <section aria-labelledby="beneficios-title" className="relative overflow-hidden border-y border-border bg-night/40 py-20 sm:py-28">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <Container className="relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="flex flex-col gap-8 lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="beneficios-title"
            eyebrow="Ecosistema TiendaNube"
            title="Todo lo que tu negocio necesita para vender online."
            description="TiendaNube te permite construir tu propio canal de ventas digital, centralizar la gestión de tu negocio y ofrecer una experiencia de compra profesional."
          />
          <Reveal delay={120} className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Trabajo como
            </p>
            <div className="w-64 max-w-full rounded-xl bg-white p-3">
              <Image
                src="/brand/tiendanube-partner-silver.webp"
                alt="TiendaNube Partner Silver"
                width={994}
                height={360}
                className="h-auto w-full"
              />
            </div>
          </Reveal>
        </div>

        <ul className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 xl:grid-cols-3">
          {benefits.map((b, i) => {
            const Icon = icons[i]
            return (
              <li key={b.title} className="bg-background">
                <Reveal delay={(i % 3) * 70} className="group flex h-full flex-col gap-5 p-6 transition-colors duration-500 hover:bg-night/60 sm:p-7">
                  <Icon className="size-6 text-sky transition-transform duration-500 group-hover:-translate-y-0.5" aria-hidden />
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg font-semibold">{b.title}</h3>
                    <p className="text-[15px] leading-relaxed text-muted-foreground">{b.text}</p>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
