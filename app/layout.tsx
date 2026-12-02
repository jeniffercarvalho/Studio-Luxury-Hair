import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import './gallery.css'

export const metadata: Metadata = {
  title: 'Studio Michelle Fonseca | Mega Hair e Extensões Capilares',
  description: 'Mega hair e extensões capilares com naturalidade, cuidado e atendimento personalizado no Studio Michelle Fonseca.',
}
export const viewport: Viewport = { themeColor: '#f7f4ef', colorScheme: 'light' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
