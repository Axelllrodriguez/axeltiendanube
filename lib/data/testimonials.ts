export type Testimonial = {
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

export const testimonials: Testimonial[] = [
  {
    placeholder: true,
    name: 'Nombre del cliente',
    business: 'Nombre del negocio',
    service: 'Creación de tienda',
    quote:
      'Espacio reservado para una reseña real. Acá va la opinión textual de un cliente que contrató la creación de su tienda.',
  },
  {
    placeholder: true,
    name: 'Nombre del cliente',
    business: 'Nombre del negocio',
    service: 'Optimización y rediseño',
    quote:
      'Espacio reservado para una reseña real. Podés acompañarla con la captura de la conversación o de la reseña original.',
  },
  {
    placeholder: true,
    name: 'Nombre del cliente',
    business: 'Nombre del negocio',
    service: 'Gestión de tienda',
    quote:
      'Espacio reservado para una reseña real de un cliente que delegó la gestión y actualización de su tienda.',
  },
]
