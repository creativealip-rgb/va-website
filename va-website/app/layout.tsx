import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Virtual Assistant Indonesia | Professional Business Support Services',
  description: 'Professional Virtual Assistant services in Indonesia. Business support, administration, executive assistance, travel management, and more for individuals, startups, and enterprises.',
  keywords: 'virtual assistant, Indonesia, business support, executive assistant, administration, VA services',
  openGraph: {
    title: 'Virtual Assistant Indonesia',
    description: 'Professional Virtual Assistant services for your business success',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}