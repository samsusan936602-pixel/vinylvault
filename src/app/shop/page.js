import { getAllProducts, sortBy, filterByPrice } from '@/lib/products';
import ShopClient from '@/components/shop/ShopClient';

export const metadata = {
  title: 'Shop All Products — VinylVault',
  description: 'Shop premium vinyl record accessories — storage, cleaning, display, turntable accessories and more.',
  alternates: { canonical: '/shop/' },
  openGraph: {
    title: 'Shop Vinyl Accessories — VinylVault',
    description: 'Shop premium vinyl record accessories — storage, cleaning, display, turntable accessories and more.',
    images: [{ url: '/images/og/vinylvault-og.svg', width: 1200, height: 630, alt: 'VinylVault shop' }],
    type: 'website',
  },
};

export default function ShopPage() {
  const products = getAllProducts();
  return <ShopClient products={products} />;
}
