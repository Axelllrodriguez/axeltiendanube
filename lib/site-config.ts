export type ServiceKey = 'creacion' | 'optimizacion' | 'gestion' | 'mantenimiento'

export const siteConfig = {
  name: 'Axel Rodríguez',
  role: 'TiendaNube Partner',
  description: 'Diseño, desarrollo y gestión de tiendas en TiendaNube.',
  url: 'https://axelrodriguez.com',

  links: {
    // Formulario para pedir una TiendaNube o agendar una llamada.
    form: 'https://docs.google.com/forms/d/e/1FAIpQLScuEopdn_Vb-p03V4kX9mNHV-vBRyMqp0rUfaw8NUV8nP7wfw/viewform?usp=header',
    // Tienda oficial donde los clientes compran y pagan los paquetes.
    store: 'https://axelrodriguez.mitiendanube.com',
    tiktok: 'https://www.tiktok.com/@axeltiendanube',
    instagram: 'https://www.instagram.com/axeltiendanube',
    linkedin: 'https://www.linkedin.com/in/axel-rodriguez-16b7a3261/',
  },

  whatsapp: {
    // +54 351 307 9334 en formato wa.me (Argentina celular: 54 + 9 + característica + número).
    number: '5493513079334',
    display: '+54 351 307 9334',
    message: 'Hola Axel, quiero hacer una consulta sobre mi TiendaNube.',
  },

  // Preselección de servicio en Google Forms.
  // Para activarla: en el formulario usá "Obtener vínculo prellenado", elegí una opción de la
  // pregunta de servicio y copiá el identificador "entry.XXXXXXX" que aparece en el enlace.
  formServiceField: {
    entryId: '',
    options: {
      creacion: 'Creación de TiendaNube',
      optimizacion: 'Optimización y rediseño',
      gestion: 'Gestión de tienda',
      mantenimiento: 'Mantenimiento y mejoras',
    } satisfies Record<ServiceKey, string>,
  },

  // Video de presentación. Opciones:
  //  { type: 'none' }                                   -> muestra el placeholder
  //  { type: 'mp4', src: '/videos/presentacion.mp4' }   -> archivo propio en /public
  //  { type: 'embed', src: 'https://www.youtube.com/embed/ID' } -> YouTube / Vimeo
  video: {
    type: 'none',
    src: '',
    cover: '/images/video-cover.png',
  } as { type: 'none' | 'mp4' | 'embed'; src: string; cover: string },
}

export function getFormUrl(service?: ServiceKey) {
  const { entryId, options } = siteConfig.formServiceField
  if (!service || !entryId) return siteConfig.links.form
  const url = new URL(siteConfig.links.form)
  url.searchParams.set('usp', 'pp_url')
  url.searchParams.set(entryId, options[service])
  return url.toString()
}

export function getWhatsAppUrl() {
  const { number, message } = siteConfig.whatsapp
  const text = encodeURIComponent(message)
  return number ? `https://wa.me/${number}?text=${text}` : `https://wa.me/?text=${text}`
}
