import Link from '@/components/ui/StaticLink';
import ProductCard from '@/components/product/ProductCard';

export default function BestSellers({ products }) {
  if (!products || products.length === 0) return null;
  return (
    <section className="archive-shelf py-24">
      <div className="max-w-container mx-auto px-6">
        <div className="mb-14 max-w-[680px]">
          <h2 className="text-3xl md:text-4xl mb-4" data-aos="fade-up" data-aos-delay="100">Collector Favorites</h2>
          <p className="text-coffee text-base max-w-[600px] mx-auto" data-aos="fade-up" data-aos-delay="200">Trusted by thousands of vinyl enthusiasts across the country.</p>
          <div className="h-px w-32 bg-gold mt-7" aria-hidden="true" />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-7" data-aos="fade-up">
          {products.map(p => <ProductCard key={p.id} product={p} variant="archive" />)}
        </div>
        <div className="text-center mt-10" data-aos="fade-up">
          <Link href="/shop" className="archive-button archive-button--ink">View All Products</Link>
        </div>
      </div>
    </section>
  );
}
