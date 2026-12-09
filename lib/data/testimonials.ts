type TextTestimonial = {
  type: 'text'
  /** true mientras sea un ejemplo. Al cargar una reseña real, poné false. */
  placeholder: boolean
  name: string
  business: string
  service: string
  quote: string
  /** Foto o avatar en /public (ej: "/testimonials/nombre.jpg"). */
  avatar?: string
  /** Captura de la conversación o reseña original en /public. */
  screenshot?: string
}

type VideoTestimonial = {
  type: 'video'
  videoId: string
  name: string
}

export type Testimonial = TextTestimonial | VideoTestimonial

export const testimonials: Testimonial[] = [
  {
    type: 'text',
    placeholder: true,
    name: 'Nombre del cliente',
    business: 'Nombre del negocio',
    service: 'Creación de tienda',
    quote:
      'Espacio reservado para una reseña real. Acá va la opinión textual de un cliente que contrató la creación de su tienda.',
  },
  {
    type: 'video',
    videoId: '1254059710',
    name: 'XERUH',
  },
  {
    type: 'text',
    placeholder: true,
    name: 'Nombre del cliente',
    business: 'Nombre del negocio',
    service: 'Optimización y rediseño',
    quote:
      'Espacio reservado para una reseña real. Podés acompañarla con la captura de la conversación o de la reseña original.',
  },
  {
    type: 'video',
    videoId: '1254059541',
    name: 'NicoLibros CBA',
  },
  {
    type: 'text',
    placeholder: true,
    name: 'Nombre del cliente',
    business: 'Nombre del negocio',
    service: 'Gestión de tienda',
    quote:
      'Espacio reservado para una reseña real de un cliente que delegó la gestión y actualización de su tienda.',
  },
]
