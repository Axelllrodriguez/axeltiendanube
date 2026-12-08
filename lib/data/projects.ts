export type Project = {
  /** true mientras el proyecto sea un ejemplo y no un trabajo publicado. */
  placeholder: boolean
  brand: string
  industry: string
  work: string
  description: string
  /** Enlace directo para proyectos que no usan un subdominio de Tiendanube. */
  url?: string
  /**
   * Subdominio de la tienda en Tiendanube. Ej: "lua" -> https://lua.mitiendanube.com
   */
  subdomain?: string
  /** Captura desktop de la home en /public (proporción 3:2). También se usa en el carrusel del inicio. */
  desktopImage?: string
  /** Captura mobile en /public (ej: "/projects/marca-mobile.jpg"). */
  mobileImage?: string
}

export function getProjectUrl(project: Project) {
  if (project.url) return project.url
  return project.subdomain ? `https://${project.subdomain}.mitiendanube.com` : ''
}

export function getStoreDomain(project: Project) {
  if (project.subdomain) return `${project.subdomain}.mitiendanube.com`
  return project.url ? new URL(project.url).hostname : ''
}

/*
 * Cada proyecto que agregues acá aparece automáticamente:
 *  - en la sección "Proyectos"
 *  - en el carrusel de fondo del inicio (si tiene desktopImage)
 */
export const projects: Project[] = [
  {
    placeholder: false,
    brand: 'XERUH',
    industry: 'Bienestar y cuidado personal',
    work: 'Diseño y desarrollo ecommerce',
    description:
      'Tienda de bienestar con productos para reducir el ruido, descansar mejor y cuidar la audición, con catálogo y compra online.',
    subdomain: 'xeruh2',
  },
  {
    placeholder: false,
    brand: 'Nico Libros',
    industry: 'Librería · Córdoba',
    work: 'Diseño y desarrollo web',
    description:
      'Sitio para una librería cordobesa con catálogo por categorías, libros destacados y pedidos por WhatsApp.',
    url: 'https://nicolibroscba.lovable.app',
  },
  {
    placeholder: true,
    brand: 'Lúa Indumentaria',
    industry: 'Moda femenina',
    work: 'Creación desde cero',
    description: 'Tienda de indumentaria con catálogo por temporadas, guía de talles y checkout optimizado para mobile.',
    subdomain: 'luaindumentaria',
    desktopImage: '/showcase/lua-indumentaria.png',
  },
  {
    placeholder: true,
    brand: 'Montaña Café',
    industry: 'Café de especialidad',
    work: 'Optimización y rediseño',
    description: 'Rediseño de identidad y estructura de la tienda para destacar orígenes, suscripciones y kits de regalo.',
    subdomain: 'montanacafe',
    desktopImage: '/showcase/cafe-montana.png',
  },
  {
    placeholder: true,
    brand: 'Bruma Cosmética',
    industry: 'Cosmética natural',
    work: 'Creación desde cero',
    description: 'Tienda con rutinas por tipo de piel, combos promocionales y fichas de producto detalladas.',
    subdomain: 'brumacosmetica',
    desktopImage: '/showcase/bruma-cosmetica.png',
  },
  {
    placeholder: true,
    brand: 'Pampa Cuero',
    industry: 'Marroquinería',
    work: 'Gestión de tienda',
    description: 'Gestión continua de catálogo, variantes de color y temporadas de descuentos.',
    subdomain: 'pampacuero',
    desktopImage: '/showcase/pampa-cuero.png',
  },
  {
    placeholder: true,
    brand: 'Nido Deco',
    industry: 'Deco y hogar',
    work: 'Optimización y rediseño',
    description: 'Nueva navegación por ambientes y colecciones para mejorar el descubrimiento de productos.',
    subdomain: 'nidodeco',
    desktopImage: '/showcase/nido-deco.png',
  },
  {
    placeholder: true,
    brand: 'Kinetic Sport',
    industry: 'Indumentaria deportiva',
    work: 'Mantenimiento y mejoras',
    description: 'Mejoras periódicas de banners, lanzamientos y configuración de envíos a todo el país.',
    subdomain: 'kineticsport',
    desktopImage: '/showcase/kinetic-sport.png',
  },
]
