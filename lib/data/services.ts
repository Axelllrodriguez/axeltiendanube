import type { ServiceKey } from '@/lib/site-config'

export type Service = {
  key: ServiceKey
  number: string
  label: string
  title: string
  description: string
  cta: string
}

export const services: Service[] = [
  {
    key: 'creacion',
    number: '01',
    label: 'Creación de TiendaNube',
    title: 'Tu TiendaNube, desde cero.',
    description:
      'Creo y diseño tu TiendaNube desde cero, desde mi administrador oficial de Partner. Configuro su estructura, diseño, productos, medios de pago, envíos y todo lo necesario para ponerla en funcionamiento.',
    cta: 'Quiero crear mi TiendaNube',
  },
  {
    key: 'optimizacion',
    number: '02',
    label: 'Optimización y rediseño',
    title: 'Tu tienda actual, a otro nivel.',
    description:
      'Rediseño y optimizo tu tienda en TiendaNube para mejorar su identidad visual, estructura, navegación y experiencia de compra, aprovechando todo lo que ya construiste.',
    cta: 'Quiero optimizar mi TiendaNube',
  },
  {
    key: 'gestion',
    number: '03',
    label: 'Gestión de TiendaNube',
    title: 'Vos te ocupás de tu negocio. Yo de tu TiendaNube.',
    description:
      'Me encargo de administrar y mantener actualizada tu TiendaNube. Gestiono productos, precios, imágenes, descripciones, categorías, banners, promociones y contenido.',
    cta: 'Quiero delegar mi TiendaNube',
  },
  {
    key: 'mantenimiento',
    number: '04',
    label: 'Mantenimiento y mejoras',
    title: 'Tu ecommerce siempre actualizado.',
    description:
      'Realizo actualizaciones, mejoras visuales, cambios de contenido, campañas promocionales y ajustes periódicos para mantener tu tienda alineada con las necesidades de tu negocio.',
    cta: 'Consultar mantenimiento',
  },
]
