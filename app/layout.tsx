import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Israel Soyombo — Senior Software Engineer',
  description:
    'Senior Software Engineer with 5 years of experience in backend, web, mobile, and applied AI. Led CivisHealth AI/backend/mobile for 20+ hospitals, UBA World (10M+ downloads), and production multi-agent systems.',
  keywords:
    'Senior Software Engineer, Backend, Web, Mobile, Applied AI, React, Next.js, Flutter, Go, Java, Spring Boot, Machine Learning, CivisHealth, Manchester',
  authors: [{ name: 'Israel Soyombo' }],
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-mono">
        <div className="min-h-screen bg-terminal-bg">{children}</div>
      </body>
    </html>
  )
}
