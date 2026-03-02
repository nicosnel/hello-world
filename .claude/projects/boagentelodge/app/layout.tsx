import type { Metadata } from 'next'
import { Inter, Fraunces } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Boa Gente Lodge – Mozambique',
  description:
    'A warm boutique lodge with garden rooms and the Zombie Cucumber restaurant in Mozambique. Book directly for the best rates.',
  openGraph: {
    title: 'Boa Gente Lodge',
    description: 'A quiet corner of Mozambique',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html className={`${inter.variable} ${fraunces.variable}`}>
      <body className="antialiased bg-warm-white text-stone-800 font-sans">
        {children}
      </body>
    </html>
  )
}
