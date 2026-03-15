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
  metadataBase: new URL('https://elsabbagh-contracting.com'),

  title: {
    default: 'شركة الصباغ للمقاولات العامة | El Sabbagh Contracting',
    template: '%s | الصباغ للمقاولات',
  },

  description:
    'شركة الصباغ للمقاولات العامة — متخصصون في جميع أعمال المقاولات والإنشاءات والتشطيبات. نقدم حلولاً متكاملة للمشاريع السكنية والتجارية بجودة عالية وتنفيذ احترافي في مصر.',

  keywords: [
    'مقاولات',
    'مقاولات عامة',
    'بناء وإنشاءات',
    'تشطيبات داخلية',
    'تشطيبات خارجية',
    'شركة بناء',
    'ترميم مباني',
    'أعمال كهربائية',
    'سباكة وصرف صحي',
    'الصباغ للمقاولات',
    'El Sabbagh Contracting',
    'مقاول عام مصر',
    'مقاولات القاهرة',
  ],

  authors: [{ name: 'شركة الصباغ للمقاولات العامة', url: 'https://elsabbagh-contracting.com' }],
  creator: 'شركة الصباغ للمقاولات العامة',
  publisher: 'شركة الصباغ للمقاولات العامة',

  openGraph: {
    type: 'website',
    locale: 'ar_EG',
    url: 'https://elsabbagh-contracting.com',
    siteName: 'الصباغ للمقاولات',
    title: 'شركة الصباغ للمقاولات العامة | El Sabbagh Contracting',
    description:
      'متخصصون في جميع أعمال المقاولات والإنشاءات والتشطيبات — جودة عالية وتنفيذ احترافي في مصر.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'شركة الصباغ للمقاولات العامة',
        type: 'image/png',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'شركة الصباغ للمقاولات العامة',
    description:
      'متخصصون في جميع أعمال المقاولات والإنشاءات والتشطيبات — جودة عالية وتنفيذ احترافي في مصر.',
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
    canonical: 'https://elsabbagh-contracting.com',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.className} ${cairo.variable} antialiased`}>
        {/*
          TopLoader يستخدم usePathname و useSearchParams
          لازم يكون داخل Suspense في Next.js App Router
        */}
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