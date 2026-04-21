import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'MEAZ - Privacy Policy & User Guide',
  description: 'Privacy Policy and User Guide for MEAZ social communication app',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
