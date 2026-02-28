import type { Metadata } from 'next'
import { Outfit, Space_Grotesk } from 'next/font/google'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { WhatsAppWidget } from '@/components/ui/whatsapp-widget'
import './globals.css'

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'AnisAuto — Véhicules sélectionnés, contact direct',
    template: '%s | AnisAuto',
  },
  description:
    'Découvrez nos véhicules sélectionnés. Annonces claires, informations transparentes, contact direct par WhatsApp ou téléphone.',
  keywords: ['voiture occasion', 'véhicule', 'auto', 'achat voiture', 'AnisAuto'],
  authors: [{ name: 'AnisAuto' }],
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: 'AnisAuto',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${outfit.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased bg-white text-dark-900">
        <Header />
        <main className="min-h-screen pt-16">{children}</main>
        <Footer />
        <WhatsAppWidget />
      </body>
    </html>
  )
}

