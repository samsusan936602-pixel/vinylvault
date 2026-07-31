import { Inter, Playfair_Display, Bebas_Neue } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { AuthProvider } from '@/context/AuthContext';
import { ToastProvider } from '@/context/ToastContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CookieBanner from '@/components/layout/CookieBanner';
import ScrollToTop from '@/components/layout/ScrollToTop';
import JsonLd from '@/components/seo/JsonLd';
import AOSInitializer from '@/components/layout/AOSInitializer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });
const bebas = Bebas_Neue({ subsets: ['latin'], weight: '400', variable: '--font-bebas' });

export const metadata = {
  metadataBase: new URL('https://vinylvault.com'),
  title: 'VinylVault — Premium Accessories for Vinyl Collectors',
  description: 'Premium storage, cleaning & display accessories for vinyl record collectors. Preserve the sound. Protect the collection.',
  keywords: 'vinyl record storage, vinyl cleaning kit, record display stand, vinyl accessories, turntable accessories',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    title: 'VinylVault — Premium Accessories for Vinyl Collectors',
    description: 'Premium storage, cleaning & display accessories for vinyl record collectors.',
    images: [{ url: '/images/og/vinylvault-og.svg', width: 1200, height: 630, alt: 'VinylVault vinyl accessories' }],
  },
  twitter: { card: 'summary_large_image', images: ['/images/og/vinylvault-og.svg'] },
};

export default function RootLayout({ children }) {
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'VinylVault LLC',
    url: 'https://vinylvault.com',
    email: 'support@vinylvault.com',
    telephone: '+1 (303) 555-0199',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1234 Walnut Street, Suite 200',
      addressLocality: 'Denver',
      addressRegion: 'Colorado',
      postalCode: '80202',
      addressCountry: 'United States',
    },
  };

  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${playfair.variable} ${bebas.variable}`}>
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='48' fill='%231A1410'/><circle cx='50' cy='50' r='12' fill='%23C9A961'/><circle cx='50' cy='50' r='4' fill='%231A1410'/></svg>" />
        <JsonLd data={orgSchema} />
      </head>
      <body>
        <ToastProvider>
          <AuthProvider>
            <CartProvider>
              <AOSInitializer />
              <a href="#main-content" className="skip-link">Skip to main content</a>
              <Navbar />
              <main id="main-content" tabIndex="-1" className="min-h-screen">{children}</main>
              <Footer />
              <CookieBanner />
              <ScrollToTop />
            </CartProvider>
          </AuthProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
