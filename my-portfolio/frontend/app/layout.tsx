import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ScrollToTop from '@/components/ScrollToTop'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  title: 'Hafiz Bekele | Full-Stack Web Developer',
  description:
    'Professional portfolio of Hafiz Bekele – Full-Stack Developer specializing in Next.js, React, TypeScript, Node.js, and modern scalable web applications.',
  keywords: [
    'Hafiz Bekele',
    'Full-Stack Developer',
    'Web Developer',
    'Next.js',
    'React',
    'Node.js',
    'TypeScript',
    'Tailwind CSS',
    'SQLite',
    'MySQL',
    'MongoDB',
    'Portfolio',
  ],
  authors: [{ name: 'Hafiz Bekele' }],
  creator: 'Hafiz Bekele',
  openGraph: {
    title: 'Hafiz Bekele | Full-Stack Web Developer',
    description:
      'Explore featured full-stack web projects, scalable architectures, and interactive digital experiences.',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    siteName: 'Hafiz Bekele Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hafiz Bekele | Full-Stack Web Developer',
    description:
      'Explore featured full-stack web projects, scalable architectures, and interactive digital experiences.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300 antialiased`}>
        <ScrollToTop />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
