import { getAllProducts, getAllCategorySlugs } from '@/lib/products';
import ShopClient from '@/components/shop/ShopClient';

export function generateStaticParams() {
  return getAllCategorySlugs().map(cat => ({ cat }));
}

export async function generateMetadata({ params }) {
  const { cat } = await params;
  const names = {
    storage: 'Record Storage', cleaning: 'Cleaning & Care', display: 'Display',
    turntable: 'Turntable', 'listening-room': 'Listening Room', gifts: 'Gifts',
  };
  return {
    title: `${names[cat] || 'Category'} — VinylVault`,
    description: `Shop premium ${names[cat] || 'vinyl accessories'} for vinyl collectors.`,
    alternates: { canonical: `/category/${cat}/` },
    openGraph: { images: ['/images/og/vinylvault-og.svg'] },
  };
}

export default async function CategoryPage({ params }) {
  const { cat } = await params;
  const allProducts = getAllProducts();
  const products = allProducts.filter(p => p.category === cat);
  return <ShopClient products={products} />;
}
