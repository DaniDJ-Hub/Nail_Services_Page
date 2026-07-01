// ============================================
// CONFIGURACIÓN DEL NEGOCIO - NAIL SALON
// ============================================
// Modifica estos valores para personalizar la landing page
// Esta estructura permite reutilizar la plantilla para otros negocios

export const BUSINESS_CONFIG = {
  // Información básica del negocio
  name: "Nail Studio Glam",
  tagline: "Uñas perfectas, atención rápida y profesional",
  
  // WhatsApp - Reemplaza con el número real (incluye código de país sin +)
  whatsapp: "9631585303",
  whatsappMessage: "Hola, quiero agendar un servicio en Nail Studio Glam 💅",
  
  // Ubicación
  address: "Av. Principal #123, Col. Centro, Ciudad de México",
  
  // Horarios
  schedule: [
    { days: "Lunes a Viernes", hours: "10:00 AM - 8:00 PM" },
    { days: "Sábados", hours: "9:00 AM - 6:00 PM" },
    { days: "Domingos", hours: "10:00 AM - 3:00 PM" },
  ],
  
  // Redes sociales (dejar vacío si no aplica)
  social: {
    instagram: "https://instagram.com/nailstudioglam",
    facebook: "https://facebook.com/nailstudioglam",
    tiktok: "",
  },
}

// ============================================
// SERVICIOS
// ============================================
export const SERVICES = [
  {
    name: "Uñas Acrílicas",
    description: "Extensiones de uñas con acabado natural o artístico",
    price: 350,
    image: "/images/service-acrylic.jpg",
    features: [
      "Aplicación completa",
      "Diseño a elegir",
      "Duración 3-4 semanas",
    ],
  },
  {
    name: "Gelish / Semipermanente",
    description: "Esmalte de larga duración con brillo intenso",
    price: 200,
    image: "/images/service-gelish.jpg",
    features: [
      "Secado rápido UV",
      "Más de 50 colores",
      "Duración 2-3 semanas",
    ],
  },
  {
    name: "Pedicure Spa",
    description: "Tratamiento completo para pies con masaje relajante",
    price: 280,
    image: "/images/service-pedicure.jpg",
    features: [
      "Exfoliación profunda",
      "Masaje relajante",
      "Esmaltado incluido",
    ],
  },
  {
    name: "Diseño Personalizado",
    description: "Arte en uñas con diseños únicos y creativos",
    price: 100,
    image: "/images/service-design.jpg",
    features: [
      "Piedras y brillos",
      "Nail art",
      "Diseños a mano alzada",
    ],
  },
]

// ============================================
// GALERÍA DE TRABAJOS
// ============================================
export const GALLERY_IMAGES = [
  { src: "/images/gallery-1.jpg", alt: "Diseño de uñas elegante" },
  { src: "/images/gallery-2.jpg", alt: "Uñas acrílicas con diseño" },
  { src: "/images/gallery-3.jpg", alt: "Nail art colorido" },
  { src: "/images/gallery-4.jpg", alt: "Uñas con brillos" },
  { src: "/images/gallery-5.jpg", alt: "Diseño minimalista" },
  { src: "/images/gallery-6.jpg", alt: "Uñas francesas modernas" },
  { src: "/images/gallery-7.jpg", alt: "Diseño floral" },
  { src: "/images/gallery-8.jpg", alt: "Uñas con piedras" },
]

// ============================================
// TESTIMONIOS
// ============================================
export const TESTIMONIALS = [
  {
    name: "María García",
    comment: "Excelente atención y los diseños quedan hermosos. Ya llevo 6 meses viniendo y siempre salgo feliz. ¡Las mejores!",
    rating: 5,
    service: "Uñas Acrílicas",
  },
  {
    name: "Ana López",
    comment: "Me encanta el servicio de gelish, dura muchísimo y los colores son preciosos. El lugar es muy limpio y acogedor.",
    rating: 5,
    service: "Gelish",
  },
  {
    name: "Sofía Martínez",
    comment: "El pedicure spa es lo máximo para consentirme. El masaje es muy relajante y mis pies quedan perfectos.",
    rating: 5,
    service: "Pedicure Spa",
  },
]

// ============================================
// MENSAJES DE WHATSAPP BUSINESS (Configuración sugerida)
// ============================================
export const WHATSAPP_MESSAGES = {
  welcome: `¡Hola! 👋 Gracias por contactar a ${BUSINESS_CONFIG.name}.

Estamos felices de atenderte. Aquí tienes nuestro menú de servicios:

💅 *Uñas Acrílicas* - Desde $350
✨ *Gelish/Semipermanente* - Desde $200
🦶 *Pedicure Spa* - Desde $280
🎨 *Diseño Personalizado* - Desde $100

📍 ${BUSINESS_CONFIG.address}
🕐 ${BUSINESS_CONFIG.schedule.map(s => `${s.days}: ${s.hours}`).join('\n')}

¿En qué podemos ayudarte?`,

  quickReplies: {
    precios: "Aquí están nuestros precios actualizados...",
    ubicacion: `Nos encontramos en: ${BUSINESS_CONFIG.address}`,
    horarios: BUSINESS_CONFIG.schedule.map(s => `${s.days}: ${s.hours}`).join('\n'),
  },
}
