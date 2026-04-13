'use client'
import type { Metadata } from 'next'
import './globals.css'
import CustomCursor from './components/CustomCursor'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <title>Keshav Wadwale — Java Full Stack Developer & AI Builder</title>
        <meta name="description" content="Portfolio of Keshav Wadwale — Java Full Stack Developer with 4+ years of experience, AI enthusiast, and builder of Toolisky." />
        <meta property="og:title" content="Keshav Wadwale — Java Full Stack Developer" />
        <meta property="og:description" content="Building scalable systems, intelligent features, and AI-powered products." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <CustomCursor />
        {children}
      </body>
    </html>
  )
}
