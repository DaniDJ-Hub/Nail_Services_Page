# Nail Studio Glam — Landing comercial

Landing page para un estudio de uñas, construida con una arquitectura orientada a
configuración: todo el contenido del negocio — nombre, contacto, horarios, redes, catálogo
de servicios con precios — vive en un solo archivo tipado. Adaptar el sitio a otro negocio
del mismo giro es editar `lib/config.ts`, sin tocar ningún componente.

`Next.js` `React` `TypeScript` `Tailwind CSS` `Radix UI` `shadcn/ui`

---

## Funcionalidades

- Catálogo de servicios con precio, descripción y características por servicio
- Agenda vía WhatsApp: el número y el mensaje prellenado salen de la configuración
- Horarios de atención, dirección y enlaces a redes sociales
- Modo claro/oscuro con `next-themes`
- Formularios validados con React Hook Form y Zod
- Carrusel con Embla y componentes accesibles sobre primitivas de Radix
- Analítica de Vercel integrada

---

## Arquitectura

```
app/
├── layout.tsx           layout raíz y metadatos
├── page.tsx             página única
└── globals.css
components/              UI (shadcn/ui sobre Radix)
lib/
├── config.ts            BUSINESS_CONFIG + SERVICES — única fuente de contenido
└── utils.ts
hooks/
```

**Por qué la configuración está centralizada.** Es una landing que se replica para varios
negocios pequeños. Separar contenido de presentación convierte cada nueva instancia en un
cambio de datos y no en una bifurcación del código.

---

## Instalación

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

## Personalización

Edita `lib/config.ts`:

```ts
export const BUSINESS_CONFIG = {
  name: "...",
  tagline: "...",
  whatsapp: "...",
  whatsappMessage: "...",
  address: "...",
  schedule: [ ... ],
  social: { instagram: "...", facebook: "...", tiktok: "..." },
}

export const SERVICES = [
  { name: "...", description: "...", price: 0, image: "...", features: [ ... ] },
]
```

Las imágenes de los servicios se colocan en `public/images/` con las rutas que indique la
configuración.
