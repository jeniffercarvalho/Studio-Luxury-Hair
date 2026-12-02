import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import {
  description,
  facebookUrl,
  instagramUrl,
  isPreview,
  shareImage,
  siteUrl,
  studioName,
  title,
} from '@/lib/site'
import './globals.css'
import './gallery.css'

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
        width: 1672,
        height: 941,
        alt: 'Cabelo longo com ondas em tons de caramelo em um salão',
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

const studioSchema = {
  '@context': 'https://schema.org',
  '@type': 'BeautySalon',
  '@id': new URL('/#studio', siteUrl).href,
  name: studioName,
  url: siteUrl.href,
  description,
  telephone: '+55 21 97511-4572',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Duque de Caxias',
    addressRegion: 'RJ',
    addressCountry: 'BR',
  },
  sameAs: [instagramUrl, facebookUrl],
  image: new URL(shareImage, siteUrl).href,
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
          href="/images/hero-chocolate-mobile.webp"
          media="(max-width: 760px)"
        />
        <link
          rel="preload"
          as="image"
          href={shareImage}
          media="(min-width: 761px)"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(studioSchema).replace(/</g, '\\u003c'),
          }}
        />
        {children}
        {process.env.VERCEL_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
