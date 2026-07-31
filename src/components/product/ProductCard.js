'use client';
import Link from '@/components/ui/StaticLink';
import Badge from '@/components/ui/Badge';
import Stars from '@/components/ui/Stars';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import { getReviewSummary } from '@/lib/reviews';

const CAT_NAMES = {
  storage: 'Record Storage', cleaning: 'Cleaning & Care', display: 'Display',
  turntable: 'Turntable', 'listening-room': 'Listening Room', gifts: 'Gifts',
};

export default function ProductCard({ product, variant = 'default' }) {
  const { add } = useCart();
  const { show } = useToast();
  const reviewSummary = getReviewSummary(product);

  const handleQuickAdd = async (e) => {
    e.preventDefault();
    if (!product.inStock) { show('Sorry, this item is out of stock.', 'error'); return; }
    await add(product.id, 1, null);
    show('Added to cart!', 'success');
  };

  return (
    <article className={`product-card product-card--${variant} group flex h-full flex-col`} data-id={product.id}>
      {product.badge && <Badge type={product.badge} />}
      {!product.inStock && <span className="product-badge bg-alert-red text-cream-white right-3 left-auto">Out of Stock</span>}
      <div className="relative aspect-square shrink-0 overflow-hidden bg-aged-paper">
        <Link href={`/product/${product.id}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={product.images[0]} alt={product.name} width={800} height={800} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        </Link>
        {product.inStock && (
          <button type="button" onClick={handleQuickAdd} aria-label={`Quick add ${product.name} to cart`} className="absolute bottom-0 left-0 right-0 py-3 bg-deep-black/90 text-cream-white text-xs font-semibold uppercase tracking-wider translate-y-full group-hover:translate-y-0 transition-transform duration-300 hover:bg-gold hover:text-deep-black">
            Quick Add
          </button>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="text-[11px] font-semibold uppercase tracking-widest text-brass mb-1.5">{CAT_NAMES[product.category] || product.category}</div>
        <h3 className="min-h-[3.75rem] font-serif text-[17px] font-semibold leading-tight text-espresso">
          <Link href={`/product/${product.id}`} title={product.name} className="hover:text-gold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">{product.name}</Link>
        </h3>
        <div className="mb-2.5 flex items-center gap-1.5 text-xs text-coffee">
          <Stars rating={reviewSummary.rating} />
          <span>({reviewSummary.count})</span>
        </div>
        <div className="mt-auto flex items-center gap-2.5">
          <span className="font-bebas text-2xl text-walnut tracking-wide">${product.price.toFixed(2)}</span>
          {product.comparePrice && <span className="text-sm text-coffee line-through">${product.comparePrice.toFixed(2)}</span>}
          {product.inStock ? (
            <span className="ml-auto text-xs text-success-green font-medium">In Stock</span>
          ) : (
            <span className="ml-auto text-xs text-alert-red font-medium">Sold Out</span>
          )}
        </div>
      </div>
    </article>
  );
}
