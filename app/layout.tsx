import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-serif',
  display: 'swap',
});

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Nail Studio Glam | Uñas Perfectas, Atención Profesional',
  description: 'Salón de uñas profesional. Uñas acrílicas, gelish, pedicure y diseños personalizados. Agenda tu cita por WhatsApp. Atención rápida y resultados increíbles.',
  keywords: 'salón de uñas, nail salon, uñas acrílicas, gelish, pedicure, manicure, diseño de uñas',
  generator: 'DigitalLocal MX',
  openGraph: {
    title: 'Nail Studio Glam | Uñas Perfectas',
    description: 'Uñas perfectas, atención rápida y profesional. Agenda tu cita por WhatsApp.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#e8a4b8',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased bg-background">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
