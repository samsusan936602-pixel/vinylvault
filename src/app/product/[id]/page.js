import { getProductById, getAllProductIds, getRelatedProducts } from '@/lib/products';
import ProductDetail from '@/components/product/ProductDetail';
import ProductCard from '@/components/product/ProductCard';
import JsonLd from '@/components/seo/JsonLd';
import Link from '@/components/ui/StaticLink';
import { notFound } from 'next/navigation';
import { getReviewSummary } from '@/lib/reviews';

export function generateStaticParams() {
  return getAllProductIds();
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return { title: 'Product Not Found — VinylVault' };
  return {
    title: `${product.name} — VinylVault`,
    description: product.description,
    alternates: { canonical: `/product/${product.id}/` },
    openGraph: {
      title: `${product.name} — VinylVault`,
      description: product.description,
      images: [{ url: product.images[0], width: 800, height: 800, alt: product.name }],
      type: 'website',
    },
  };
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();
  const related = getRelatedProducts(product, 4);
  const reviewSummary = getReviewSummary(product);

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images,
    description: product.description,
    sku: product.sku,
    brand: { '@type': 'Brand', name: 'VinylVault' },
    offers: {
      '@type': 'Offer',
      price: product.price.toFixed(2),
      priceCurrency: 'USD',
      availability: product.inStock !== false ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: reviewSummary.rating,
      reviewCount: reviewSummary.count,
    },
  };

  return (
    <>
      <JsonLd data={productSchema} />
      <ProductDetail product={product} />
      {related.length > 0 && (
        <section className="py-16 bg-aged-paper">
          <div className="max-w-container mx-auto px-6">
            <div className="text-center mb-10">
              <span className="section-eyebrow">You May Also Like</span>
              <h2 className="text-3xl">Related Products</h2>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-7">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
