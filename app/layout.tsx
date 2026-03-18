import type { Metadata, Viewport } from 'next';
import { Suspense } from 'react';
import { Cairo } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
import TopLoader from '@/components/ui/TopLoader';

const cairo = Cairo({
  subsets: ['arabic'],
  variable: '--font-cairo',
  display: 'swap',
});

/* ─── Viewport ─── */
export const viewport: Viewport = {
  themeColor: '#0f172a',
  width: 'device-width',
  initialScale: 1,
};

/* ─── Metadata ─── */
export const metadata: Metadata = {
  metadataBase: new URL('https://alsabbaghgroup.com'),

  title: {
    default: 'AL-SABBAGH GROUP',
    template: '%s | AL-SABBAGH GROUP',
  },

  description:
    'AL-SABBAGH GROUP متخصصة في جميع أعمال المقاولات والإنشاءات والتشطيبات، وتقدم حلولاً متكاملة للمشاريع السكنية والتجارية بجودة عالية وتنفيذ احترافي في مصر.',

  keywords: [
    'AL-SABBAGH GROUP',
    'مقاولات',
    'مقاولات عامة',
    'بناء وإنشاءات',
    'تشطيبات داخلية',
    'تشطيبات خارجية',
    'شركة بناء',
    'ترميم مباني',
    'أعمال كهربائية',
    'سباكة وصرف صحي',
    'مقاول عام مصر',
    'مقاولات القاهرة',
    'construction company egypt',
    'general contracting egypt',
    'finishing works egypt',
  ],

  authors: [{ name: 'AL-SABBAGH GROUP', url: 'https://alsabbaghgroup.com' }],
  creator: 'AL-SABBAGH GROUP',
  publisher: 'AL-SABBAGH GROUP',

  openGraph: {
    type: 'website',
    locale: 'ar_EG',
    url: 'https://alsabbaghgroup.com',
    siteName: 'AL-SABBAGH GROUP',
    title: 'AL-SABBAGH GROUP',
    description:
      'حلول متكاملة في أعمال المقاولات والإنشاءات والتشطيبات بجودة عالية وتنفيذ احترافي في مصر.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'AL-SABBAGH GROUP',
        type: 'image/png',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'AL-SABBAGH GROUP',
    description:
      'حلول متكاملة في أعمال المقاولات والإنشاءات والتشطيبات بجودة عالية وتنفيذ احترافي في مصر.',
    images: ['/opengraph-image'],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },

  manifest: '/site.webmanifest',

  category: 'construction',
  alternates: {
    canonical: 'https://alsabbaghgroup.com',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.className} ${cairo.variable} antialiased`}>
        <Suspense fallback={null}>
          <TopLoader color="#f59e0b" height={3} />
        </Suspense>

        <Header />
        <main className="pt-20">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}