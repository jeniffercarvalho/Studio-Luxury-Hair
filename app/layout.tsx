import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import {
  description,
  isPreview,
  shareImage,
  siteUrl,
  studioName,
  title,
} from '@/lib/site'
import './globals.css'
import './gallery.css'
// Visual editorial da página inicial; não interfere no agendamento.
import './editorial.css'

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title,
  description,
  alternates: { canonical: '/' },
  robots: { index: !isPreview, follow: !isPreview },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: '/',
    siteName: studioName,
    title,
    description,
    images: [
      {
        url: shareImage,
        width: 1599,
        height: 901,
        alt: 'Cabelo longo com ondas loiras em um salão',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [shareImage],
  },
}

export const viewport: Viewport = {
  themeColor: '#f7f4ef',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/hero-banner-balayage.webp"
          media="(max-width: 760px)"
        />
        <link
          rel="preload"
          as="image"
          href="/images/hero-banner-balayage.webp"
          media="(min-width: 761px)"
        />
      </head>
      <body>
        {children}
        {process.env.VERCEL_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
