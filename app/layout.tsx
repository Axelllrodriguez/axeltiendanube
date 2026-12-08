import type { Metadata, Viewport } from 'next'
import { Inter, Manrope } from 'next/font/google'
import { siteConfig } from '@/lib/site-config'
import { SitePreloader } from '@/components/site-preloader'
import { CookieConsent } from '@/components/cookie-consent'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })

const title = 'Axel Rodríguez | TiendaNube Partner — Diseño y desarrollo para TiendaNube'
const description =
  'Diseño, desarrollo, optimizo y gestiono tiendas en TiendaNube. Creación desde cero, rediseño, gestión de productos y mantenimiento mensual para tu ecommerce.'

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description,
  keywords: [
    'TiendaNube',
    'TiendaNube Partner',
    'diseño de tiendas en TiendaNube',
    'ecommerce',
    'gestión de tiendas',
    'Axel Rodríguez',
  ],
  authors: [{ name: 'Axel Rodríguez' }],
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    title,
    description,
    siteName: 'Axel Rodríguez | TiendaNube Partner',
    images: [{ url: '/brand/logo-axel-rodriguez.png', width: 1536, height: 1024, alt: 'Axel Rodríguez — TiendaNube Partner' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/brand/logo-axel-rodriguez.png'],
  },
  icons: {
    icon: '/brand/tiendanube-icon.jpg',
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#05070D',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${manrope.variable} bg-background`} suppressHydrationWarning>
      <body className="antialiased">
        <SitePreloader />
        <CookieConsent />
        {children}
      </body>
    </html>
  )
}
