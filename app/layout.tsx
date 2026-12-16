import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Header, Footer, WhatsAppFloat } from '@/components/SiteChrome';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://3adev-theta.vercel.app';

export const metadata: Metadata = {
  title: {
    default: '3ADev Innovation — Technology. Innovation. Impact.',
    template: '%s | 3ADev Innovation',
  },
  description: '3ADev Innovation conçoit des produits numériques, des plateformes et des solutions technologiques qui transforment les idées en impact concret. Agence de développement web et mobile.',
  keywords: ['développement web', 'agence digitale', 'innovation technologique', 'plateformes numériques', 'mobile apps', '3ADev'],
  authors: [{ name: '3ADev Innovation' }],
  creator: '3ADev Innovation',
  publisher: '3ADev Innovation',
  metadataBase: new URL(baseUrl),
  alternates: {
    canonical: baseUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: baseUrl,
    siteName: '3ADev Innovation',
    title: '3ADev Innovation — Technology. Innovation. Impact.',
    description: 'Nous concevons des produits numériques, des plateformes et des solutions technologiques qui transforment les idées en impact concret.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: '3ADev Innovation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '3ADev Innovation — Technology. Innovation. Impact.',
    description: 'Nous concevons des produits numériques, des plateformes et des solutions technologiques qui transforment les idées en impact concret.',
    images: ['/og-image.jpg'],
    creator: '@3ADev',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#101012',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="format-detection" content="telephone=no" />
        {/* Font preloading for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* DNS prefetch for external resources */}
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://*.supabase.co" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: '3ADev Innovation',
              url: baseUrl,
              logo: `${baseUrl}/logo.png`,
              description: '3ADev Innovation conçoit des produits numériques, des plateformes et des solutions technologiques qui transforment les idées en impact concret.',
              address: {
                '@type': 'PostalAddress',
                addressCountry: 'FR',
              },
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'sales',
                email: 'contact@3adev.com',
                availableLanguage: 'French',
              },
              sameAs: [
                'https://www.linkedin.com/company/3adev',
                'https://twitter.com/3ADev',
              ],
            }),
          }}
        />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
