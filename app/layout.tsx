import type { Metadata, Viewport } from 'next'
import { Instrument_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const sans = Instrument_Sans({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-sans',
  display: 'swap',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Israel Soyombo — Senior Software Engineer',
  description:
    'Senior Software Engineer with 5 years of experience building complex production systems across web apps, backend, mobile and AI. Led CivisHealth AI/backend/mobile for 20+ hospitals, UBA World (10M+ downloads), and production multi-agent systems.',
  keywords:
    'Senior Software Engineer, Backend, Web, Mobile, Applied AI, React, Next.js, Flutter, Go, Java, Spring Boot, Machine Learning, CivisHealth, Manchester',
  authors: [{ name: 'Israel Soyombo' }],
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F3F5F1' },
    { media: '(prefers-color-scheme: dark)', color: '#0D1512' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
