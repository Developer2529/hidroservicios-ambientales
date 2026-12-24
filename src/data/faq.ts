import type { FaqCategory, FaqItem } from '@/types'

export const faqCategoryLabels: Record<FaqCategory | 'todas', string> = {
  todas: 'Todas',
  servicios: 'Servicios',
  mantenimiento: 'Mantenimiento',
  cotizacion: 'Cotización',
  cobertura: 'Cobertura',
}

// Respuestas borrador basadas en el catálogo actual: validar detalles operativos con el cliente.
export const faqs: FaqItem[] = [
  {
    id: 'que-servicios-ofrecen',
    category: 'servicios',
    featured: true,
    question: '¿Qué tipos de servicios realizan para empresas y residencias?',
    answer:
      'Realizamos mantenimiento de plantas de tratamiento de aguas residuales, lagunas y estanques, saneamiento de pozos sépticos, limpieza de trampas de grasas, registros y cámaras de inspección, cárcamos de bombeo, extracción de pozo lodosal con camiones de succión y retiro de desechos sólidos industriales en contenedores.',
  },
  {
    id: 'frecuencia-trampas-y-pozos',
    category: 'mantenimiento',
    featured: true,
    question: '¿Cada cuánto se recomienda limpiar una trampa de grasas o un pozo séptico?',
    answer:
      'La frecuencia suele depender del volumen de uso y la capacidad del sistema. En cocinas comerciales o restaurantes generalmente requiere limpiezas más seguidas que en residencias, mientras que los pozos sépticos y plantas se programan según el nivel de lodos y la carga diaria. Podemos ayudarte a definir un calendario preventivo.',
  },
  {
    id: 'como-cotizar',
    category: 'cotizacion',
    featured: true,
    question: '¿Cómo puedo solicitar una cotización o evaluación técnica?',
    answer:
      'Puedes escribirnos desde el formulario de Contacto, llamarnos o enviarnos un mensaje por WhatsApp indicando el tipo de servicio, el inmueble y una descripción breve. Según el caso, podemos darte una orientación inicial o coordinar una revisión técnica para preparar la propuesta.',
  },
  {
    id: 'planes-mantenimiento',
    category: 'mantenimiento',
    featured: true,
    question: '¿Ofrecen planes de mantenimiento periódico o solo servicios puntuales?',
    answer:
      'Trabajamos tanto servicios puntuales de limpieza y extracción como planes de mantenimiento preventivo programado para empresas, condominios e industrias que necesitan mantener sus sistemas operando con normalidad todo el año.',
  },
  {
    id: 'horario-y-cobertura',
    category: 'cobertura',
    featured: true,
    question: '¿Cuál es su horario de atención y qué zonas cubren?',
    answer:
      'Atendemos desde Santo Domingo en horario de lunes a sábado de 7:00 a.m. a 6:00 p.m. Para trabajos fuera de la ciudad o solicitudes de emergencia fuera de horario, contáctanos por teléfono o WhatsApp para confirmar disponibilidad según el tipo de equipo requerido.',
  },
  {
    id: 'constancias-servicio',
    category: 'servicios',
    question: '¿Entregan constancia o informe del servicio realizado?',
    answer:
      'Si tu empresa, restaurante o industria requiere documentación de respaldo sobre la limpieza o extracción realizada, indícalo al momento de cotizar para confirmar el tipo de constancia o informe que aplica al servicio.',
  },
  {
    id: 'equipos-succion',
    category: 'servicios',
    question: '¿Con qué equipos realizan el vaciado y la extracción de lodos?',
    answer:
      'La extracción de pozos sépticos y pozos lodosales se realiza con camiones de succión y personal capacitado para manejar el vaciado, el transporte y la limpieza de forma ordenada y segura.',
  },
  {
    id: 'preparacion-visita',
    category: 'cotizacion',
    question: '¿Qué necesito tener listo antes de que llegue el equipo?',
    answer:
      'Por lo general conviene asegurar acceso despejado para el vehículo y las mangueras, ubicar previamente las tapas de registros, pozos o trampas de grasas y designar a una persona encargada que indique el punto de trabajo al equipo.',
  },
]

export const featuredFaqs: FaqItem[] = faqs.filter((item) => item.featured)