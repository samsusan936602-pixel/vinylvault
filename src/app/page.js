import { getBestSellers, getAllProducts } from '@/lib/products';
import Hero from '@/components/home/Hero';
import ValuesBar from '@/components/home/ValuesBar';
import CategoryGrid from '@/components/home/CategoryGrid';
import BestSellers from '@/components/home/BestSellers';
import BrandStory from '@/components/home/BrandStory';
import Gallery from '@/components/home/Gallery';
import Newsletter from '@/components/home/Newsletter';

export default function HomePage() {
  const products = getAllProducts();
  const bestSellers = getBestSellers(8);

  return (
    <>
      <Hero />
      <ValuesBar />
      <CategoryGrid />
      <BestSellers products={bestSellers} />
      <BrandStory />
      <Gallery />
      <Newsletter />
    </>
  );
}