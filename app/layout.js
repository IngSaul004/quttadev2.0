import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Desarrollo Web Profesional en México | Quttadev',
  description: 'Quttadev crea páginas web modernas, rápidas y optimizadas para negocios en México. Solicita tu cotización hoy.',
  keywords: ['desarrollo web', 'páginas web', 'Guadalajara', 'México', 'diseño web profesional'],
  authors: [{ name: 'Quttadev' }],
  robots: 'index, follow',
  openGraph: {
    title: 'Desarrollo Web Profesional en México | Quttadev',
    description: 'Páginas web modernas, rápidas y optimizadas para negocios en México.',
    url: 'https://quttadev.com',
    siteName: 'Quttadev',
    images: [{ url: 'https://quttadev.com/preview.jpg' }],
    locale: 'es_MX',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Desarrollo Web Profesional en México | Quttadev',
    description: 'Páginas web modernas, rápidas y optimizadas para negocios en México.',
    images: ['https://quttadev.com/preview.jpg'],
  },
}

const schemaData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Quttadev",
  "url": "https://quttadev.com",
  "logo": "https://quttadev.com/quttadev-logo.png",
  "description": "Desarrollo web profesional para negocios en México.",
  "areaServed": "México",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Guadalajara",
    "addressRegion": "Jalisco",
    "addressCountry": "MX"
  },
  "numberOfEmployees": { "@type": "QuantitativeValue", "value": 2 },
  "sameAs": [
    "https://www.instagram.com/quttadev",
    "https://www.facebook.com/quttadev"
  ]
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
        {children}
      </body>
    </html>
  )
}