import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Gilda_Display, Josefin_Sans } from 'next/font/google'
import './globals.css'

const gilda = Gilda_Display({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-gilda',
})

const josefin = Josefin_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  variable: '--font-josefin',
})

export const metadata: Metadata = {
  title: 'Giuliana & Mauro — 5 giugno 2027, The Boat by Gregory’s, Roma',
  description:
    'Siete invitati alla festa di matrimonio di Giuliana e Mauro, sabato 5 giugno 2027 a bordo di The Boat by Gregory’s, sul Tevere a Roma.',
  generator: 'v0.app',
  openGraph: {
    title: 'Giuliana & Mauro — Siete invitati',
    description: 'Sabato 5 giugno 2027 · The Boat by Gregory’s · Roma',
    images: ['/images/grammofono-piume.png'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#cbddd1',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="it" className={`bg-background ${gilda.variable} ${josefin.variable}`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
