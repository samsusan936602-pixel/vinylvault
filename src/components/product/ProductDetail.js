'use client';
import { useState } from 'react';
import Link from '@/components/ui/StaticLink';
import Stars from '@/components/ui/Stars';
import ProductReviews from '@/components/product/ProductReviews';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import { getReviewSummary } from '@/lib/reviews';

const CAT_NAMES = {
  storage: 'Record Storage', cleaning: 'Cleaning & Care', display: 'Display',
  turntable: 'Turntable', 'listening-room': 'Listening Room', gifts: 'Gifts',
};

export default function ProductDetail({ product }) {
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [variants, setVariants] = useState({});
  const [tab, setTab] = useState('desc');
  const { add } = useCart();
  const { show } = useToast();

  const inStock = product.inStock !== false;
  const reviewSummary = getReviewSummary(product);

  const handleAdd = async () => {
    if (!inStock) { show('Sorry, this item is out of stock.', 'error'); return; }
    await add(product.id, qty, Object.keys(variants).length > 0 ? variants : null);
    show('Added to cart!', 'success');
  };

  const handleBuyNow = async () => {
    if (!inStock) return;
    await add(product.id, qty, Object.keys(variants).length > 0 ? variants : null);
    window.location.href = '/checkout';
  };

  return (
    <div className="pt-[120px] pb-20">
      <div className="max-w-container mx-auto px-6">
        <div className="text-xs text-coffee mb-6">
          <Link href="/" className="hover:text-gold">Home</Link> <span>/</span>{' '}
          <Link href="/shop" className="hover:text-gold">Shop</Link> <span>/</span>{' '}
          <Link href={`/category/${product.category}`} className="hover:text-gold">{CAT_NAMES[product.category]}</Link> <span>/</span>{' '}
          {product.name}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Gallery */}
          <div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-aged-paper mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={product.images[activeImg]} alt={product.name} width={800} height={800} className="w-full h-full object-cover" />
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3" role="group" aria-label="Product image thumbnails">
                {product.images.map((img, i) => (
                  <button key={i} type="button" aria-label={`View image ${i + 1} of ${product.name}`} aria-pressed={i === activeImg} onClick={() => setActiveImg(i)} className={`aspect-square rounded overflow-hidden border-2 transition-all ${i === activeImg ? 'border-gold' : 'border-transparent hover:border-brass'}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img} alt={`${product.name} view ${i + 1}`} width={200} height={200} loading="lazy" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-widest text-brass mb-2">{CAT_NAMES[product.category]}</div>
            <h1 className="text-3xl mb-3">{product.name}</h1>
            <span className="sr-only">Product details</span>
            <div className="flex items-center gap-2 mb-5 text-sm text-coffee">
              <Stars rating={reviewSummary.rating} />
              <span>{reviewSummary.rating.toFixed(1)} ({reviewSummary.count} reviews)</span>
            </div>
            <div className="flex items-center gap-4 mb-6">
              <span className="font-bebas text-4xl text-walnut">${product.price.toFixed(2)}</span>
              {product.comparePrice && <span className="text-xl text-coffee line-through">${product.comparePrice.toFixed(2)}</span>}
              {product.comparePrice && <span className="bg-alert-red text-cream-white px-3 py-1 rounded text-xs font-bold uppercase">Save ${(product.comparePrice - product.price).toFixed(2)}</span>}
            </div>
            <p className="text-coffee leading-relaxed mb-7">{product.description}</p>

            {/* Stock status */}
            <div className="mb-5">
              {inStock ? (
                <span className="text-sm text-success-green font-medium flex items-center gap-1">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
                  In Stock — Ready to Ship
                </span>
              ) : (
                <span className="text-sm text-alert-red font-medium">Out of Stock — Check Back Soon</span>
              )}
            </div>

            {/* Variants */}
            {product.variants && product.variants.length > 0 && product.variants.map(v => (
              <div key={v.name} className="mb-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-walnut mb-2.5">{v.name}</div>
                <div className="flex gap-2.5 flex-wrap">
                  {v.options.map((opt, i) => (
                    <button
                      type="button"
                      key={opt}
                      onClick={() => setVariants(prev => ({ ...prev, [v.name]: opt }))}
                      aria-pressed={variants[v.name] === opt || (i === 0 && !variants[v.name])}
                      className={`px-5 py-2.5 border-2 rounded text-xs transition-all ${variants[v.name] === opt || (i === 0 && !variants[v.name]) ? 'border-gold bg-gold text-deep-black' : 'border-walnut/15 bg-cream-white text-espresso hover:border-brass'}`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {/* Quantity */}
            <div className="mb-7">
              <div className="text-xs font-semibold uppercase tracking-wider text-walnut mb-2.5">Quantity</div>
              <div className="flex items-center border-2 border-walnut/15 rounded w-fit overflow-hidden">
                <button type="button" aria-label="Decrease quantity" onClick={() => setQty(q => Math.max(1, q - 1))} className="w-11 h-11 flex items-center justify-center text-xl text-walnut hover:bg-aged-paper">-</button>
                <label htmlFor="product-qty" className="sr-only">Quantity</label>
                <input id="product-qty" aria-label="Quantity" type="number" value={qty} onChange={e => setQty(Math.max(1, Math.min(99, parseInt(e.target.value) || 1)))} className="w-14 h-11 text-center font-semibold bg-cream-white border-0 focus:outline-none" />
                <button type="button" aria-label="Increase quantity" onClick={() => setQty(q => Math.min(99, q + 1))} className="w-11 h-11 flex items-center justify-center text-xl text-walnut hover:bg-aged-paper">+</button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-7">
              <button type="button" onClick={handleAdd} disabled={!inStock} className="btn btn-primary btn-lg flex-1 disabled:opacity-50 disabled:cursor-not-allowed">Add to Cart</button>
              <button type="button" onClick={handleBuyNow} disabled={!inStock} className="btn btn-dark btn-lg disabled:opacity-50 disabled:cursor-not-allowed">Buy Now</button>
            </div>

            {/* Meta */}
            <div className="border-t border-walnut/10 pt-6">
              <div className="flex py-2.5 text-sm border-b border-walnut/5">
                <span className="font-semibold text-walnut w-[140px] flex-shrink-0">SKU</span>
                <span className="text-coffee">{product.sku}</span>
              </div>
              <div className="flex py-2.5 text-sm border-b border-walnut/5">
                <span className="font-semibold text-walnut w-[140px] flex-shrink-0">Category</span>
                <span className="text-coffee">{CAT_NAMES[product.category]}</span>
              </div>
              {product.specs && product.specs.material && (
                <div className="flex py-2.5 text-sm border-b border-walnut/5">
                  <span className="font-semibold text-walnut w-[140px] flex-shrink-0">Material</span>
                  <span className="text-coffee">{product.specs.material}</span>
                </div>
              )}
              {product.specs && product.specs.dimensions && (
                <div className="flex py-2.5 text-sm border-b border-walnut/5">
                  <span className="font-semibold text-walnut w-[140px] flex-shrink-0">Dimensions</span>
                  <span className="text-coffee">{product.specs.dimensions}</span>
                </div>
              )}
              {product.specs && product.specs.weight && (
                <div className="flex py-2.5 text-sm border-b border-walnut/5">
                  <span className="font-semibold text-walnut w-[140px] flex-shrink-0">Weight</span>
                  <span className="text-coffee">{product.specs.weight}</span>
                </div>
              )}
              <div className="flex py-2.5 text-sm border-b border-walnut/5">
                <span className="font-semibold text-walnut w-[140px] flex-shrink-0">Shipping</span>
                <span className="text-coffee">Free shipping on orders over $50</span>
              </div>
              <div className="flex py-2.5 text-sm">
                <span className="font-semibold text-walnut w-[140px] flex-shrink-0">Returns</span>
                <span className="text-coffee">7-day return policy</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16 border-t border-walnut/10">
          <div className="flex gap-8 py-6" role="tablist" aria-label="Product information tabs">
            {['desc', 'specs', 'shipping'].map(t => (
              <button key={t} type="button" role="tab" aria-selected={tab === t} aria-controls={`tabpanel-${t}`} id={`tab-${t}`} onClick={() => setTab(t)} className={`text-sm font-semibold uppercase tracking-wider pb-1 border-b-2 transition-all ${tab === t ? 'text-walnut border-gold' : 'text-coffee border-transparent hover:text-walnut'}`}>
                {t === 'desc' ? 'Description' : t === 'specs' ? 'Specifications' : 'Shipping & Returns'}
              </button>
            ))}
          </div>
          <div className="py-6">
            {tab === 'desc' && (
              <div role="tabpanel" id="tabpanel-desc" aria-labelledby="tab-desc" className="text-coffee leading-relaxed space-y-3">
                <p>{product.description}</p>
                {product.longDescription && <p>{product.longDescription}</p>}
              </div>
            )}
            {tab === 'specs' && (
              <div role="tabpanel" id="tabpanel-specs" aria-labelledby="tab-specs">
              {product.specs ? (
                <table className="w-full">
                  <tbody>
                    {Object.entries(product.specs).map(([k, v]) => (
                      <tr key={k} className="border-b border-walnut/8">
                        <th scope="row" className="py-3 px-4 font-semibold text-walnut w-[200px] capitalize text-left">{k}</th>
                        <td className="py-3 px-4 text-coffee">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : <p className="text-coffee">No specifications available.</p>}
              </div>
            )}
            {tab === 'shipping' && (
              <div role="tabpanel" id="tabpanel-shipping" aria-labelledby="tab-shipping" className="text-coffee leading-relaxed space-y-3">
                <p><strong>Shipping:</strong> Free standard shipping on all orders over $50 within the United States. Orders under $50 ship for a flat rate of $7.99. Most orders arrive within 3-5 business days.</p>
                <p><strong>Returns:</strong> We offer a 7-day return policy from the date of delivery. Items must be unused and in original packaging. See our <Link href="/policies/returns" className="text-gold underline">Return Policy</Link> for details.</p>
              </div>
            )}
          </div>
        </div>

        {/* Reviews */}
        <ProductReviews product={product} />
      </div>
    </div>
  );
}
