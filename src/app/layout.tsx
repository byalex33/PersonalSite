import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import Analytics from '@/components/Analytics';
import Navigation from '@/components/Navigation';
import './globals.css';

const description = 'Alex is a UK-based full-stack developer specialising in React, Node.js, websites, and systems work.';

export const metadata: Metadata = {
  metadataBase: new URL('https://byalex.gg'),
  title: {
    default: 'Alex | Full-Stack Developer',
    template: '%s | byalex.gg',
  },
  description,
  authors: [{ name: 'Alex', url: 'https://byalex.gg' }],
  creator: 'Alex',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: '/',
    siteName: 'byalex.gg',
    title: 'Alex | Full-Stack Developer',
    description,
    images: [
      {
        url: '/android-chrome-512x512.png',
        width: 512,
        height: 512,
        alt: "Alex's portfolio logo",
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Alex | Full-Stack Developer',
    description,
    images: ['/android-chrome-512x512.png'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark',
  themeColor: '#000000',
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Alex',
  url: 'https://byalex.gg/',
  jobTitle: 'Full-Stack Developer',
  sameAs: [
    'https://github.com/developedbyalex',
  ],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-GB">
      <body>
        <div className="site-shell">
          <a className="skip-link" href="#main-content">Skip to main content</a>

          <header className="site-header">
            <Navigation />
          </header>

          <main id="main-content" tabIndex={-1}>{children}</main>

          <footer className="site-footer">
            <p>© byalex.gg. All rights reserved.</p>
            <Link href="/privacy">Privacy</Link>
          </footer>
        </div>

        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
