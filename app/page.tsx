import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { WhatsAppFloat } from '@/components/whatsapp-float'
import { Hero } from '@/components/sections/hero'
import { VideoIntro } from '@/components/sections/video-intro'
import { Services } from '@/components/sections/services'
import { Packages } from '@/components/sections/packages'
import { Benefits } from '@/components/sections/benefits'
import { Projects } from '@/components/sections/projects'
import { Testimonials } from '@/components/sections/testimonials'
import { Process } from '@/components/sections/process'
import { About } from '@/components/sections/about'
import { FinalCta } from '@/components/sections/final-cta'
import { Faq } from '@/components/sections/faq'

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
      >
        Saltar al contenido
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <VideoIntro />
        <Services />
        <Packages />
        <Benefits />
        <Projects />
        <Testimonials />
        <Process />
        <About />
        <FinalCta />
        <Faq />
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  )
}
