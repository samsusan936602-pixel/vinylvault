'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from '@/components/ui/StaticLink';
import ProductCard from '@/components/product/ProductCard';
import { sortBy, filterByPrice } from '@/lib/utils';

const CAT_NAMES = {
  storage: 'Record Storage', cleaning: 'Cleaning & Care', display: 'Display',
  turntable: 'Turntable', 'listening-room': 'Listening Room', gifts: 'Gifts',
};

const FILTERS = [
  { slug: '', label: 'All Products' },
  { slug: 'storage', label: 'Record Storage' },
  { slug: 'cleaning', label: 'Cleaning & Care' },
  { slug: 'display', label: 'Display' },
  { slug: 'turntable', label: 'Turntable' },
  { slug: 'listening-room', label: 'Listening Room' },
  { slug: 'gifts', label: 'Gifts' },
];

export default function ShopClient({ products }) {
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('featured');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [query, setQuery] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);

  const filtered = useMemo(() => {
    let result = products;
    if (category) result = result.filter(p => p.category === category);
    if (query.trim()) {
      const normalizedQuery = query.trim().toLowerCase();
      result = result.filter(p => [p.name, p.description, p.category, p.subcategory]
        .some(value => value.toLowerCase().includes(normalizedQuery)));
    }
    if (minPrice || maxPrice) {
      const min = parseFloat(minPrice) || 0;
      const max = parseFloat(maxPrice) || 9999;
      result = filterByPrice(result, min, max);
    }
    return sortBy(result, sort);
  }, [products, category, sort, minPrice, maxPrice, query]);

  useEffect(() => { setVisibleCount(12); }, [category, sort, minPrice, maxPrice, query]);

  const shownProducts = filtered.slice(0, visibleCount);
  const clearFilters = () => {
    setCategory('');
    setMinPrice('');
    setMaxPrice('');
    setQuery('');
  };

  const filters = (idPrefix) => (
    <div className="space-y-8">
      <fieldset className="pb-6 border-b border-walnut/10">
        <legend className="text-xs font-bold uppercase tracking-wider text-walnut mb-4">Categories</legend>
        <ul className="space-y-1">
          {FILTERS.map(f => (
            <li key={f.slug}>
              <button type="button" onClick={() => setCategory(f.slug)} aria-pressed={category === f.slug} className={`text-left text-sm py-1.5 hover:text-gold transition-colors ${category === f.slug ? 'text-gold font-semibold' : 'text-coffee'}`}>
                {f.label}
              </button>
            </li>
          ))}
        </ul>
      </fieldset>
      <fieldset className="pb-6 border-b border-walnut/10">
        <legend className="text-xs font-bold uppercase tracking-wider text-walnut mb-4">Price Range</legend>
        <div className="flex items-center gap-3">
          <label className="sr-only" htmlFor={`${idPrefix}-min-price`}>Minimum price</label>
          <input id={`${idPrefix}-min-price`} type="number" min="0" placeholder="$ Min" value={minPrice} onChange={e => setMinPrice(e.target.value)} className="w-full px-3 py-2 border border-walnut/15 rounded text-xs" />
          <span aria-hidden="true">—</span>
          <label className="sr-only" htmlFor={`${idPrefix}-max-price`}>Maximum price</label>
          <input id={`${idPrefix}-max-price`} type="number" min="0" placeholder="$ Max" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} className="w-full px-3 py-2 border border-walnut/15 rounded text-xs" />
        </div>
      </fieldset>
      <button type="button" onClick={clearFilters} className="text-sm font-semibold text-walnut underline underline-offset-4 hover:text-gold">Clear filters</button>
    </div>
  );

  return (
    <>
      <section className="bg-deep-black text-center pt-[112px] pb-8 sm:pt-[140px] sm:pb-16 relative overflow-hidden">
        <h1 className="text-cream-white text-4xl mb-3">{category ? CAT_NAMES[category] : 'All Products'}</h1>
        <p className="text-cream/70">Premium accessories for vinyl collectors</p>
        <div className="text-xs text-cream/50 mt-4">
          <Link href="/" className="text-gold">Home</Link> <span>/</span> <span>Shop</span>
        </div>
      </section>

      <div className="max-w-container mx-auto px-4 sm:px-6 py-8 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-10">
          <aside className="hidden lg:block lg:sticky lg:top-[100px] self-start">{filters('desktop')}</aside>

          {/* Products */}
          <div>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center mb-6 sm:mb-8 pb-4 border-b border-walnut/10">
              <span className="text-sm text-coffee">{filtered.length} products</span>
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" aria-controls="mobile-filters" aria-expanded={filtersOpen} onClick={() => setFiltersOpen(true)} className="lg:hidden px-4 py-2 border border-walnut/20 rounded text-xs font-semibold text-walnut">Filters</button>
                <label className="sr-only" htmlFor="shop-sort">Sort products</label>
                <select id="shop-sort" value={sort} onChange={e => setSort(e.target.value)} className="px-4 py-2 border border-walnut/15 rounded text-xs bg-cream-white text-espresso cursor-pointer">
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="name">A-Z</option>
                </select>
              </div>
            </div>
            <label className="sr-only" htmlFor="shop-search">Search products</label>
            <input id="shop-search" type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search accessories" className="w-full mb-6 px-4 py-3 border border-walnut/15 rounded bg-cream-white text-sm" />
            {filtered.length === 0 ? (
              <div className="text-center text-coffee py-16"><p>No products found matching your criteria.</p><button type="button" onClick={clearFilters} className="mt-4 text-walnut font-semibold underline underline-offset-4">Clear filters</button></div>
            ) : (
              <>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {shownProducts.map(p => <ProductCard key={p.id} product={p} />)}
                </div>
                {visibleCount < filtered.length && <div className="mt-10 text-center"><button type="button" onClick={() => setVisibleCount(count => count + 12)} className="btn btn-ghost">Load more products</button></div>}
              </>
            )}
          </div>
        </div>
      </div>
      {filtersOpen && <div id="mobile-filters" role="dialog" aria-modal="true" aria-label="Shop filters" className="fixed inset-0 z-[1100] lg:hidden">
        <button type="button" aria-label="Close filters" onClick={() => setFiltersOpen(false)} className="absolute inset-0 bg-deep-black/60" />
        <div className="relative ml-auto h-full w-[min(88vw,360px)] overflow-y-auto bg-cream-white p-6 shadow-2xl">
          <div className="flex items-center justify-between mb-8"><h2 className="text-2xl">Filters</h2><button type="button" onClick={() => setFiltersOpen(false)} className="text-sm font-semibold text-walnut underline underline-offset-4">Done</button></div>
          {filters('mobile')}
        </div>
      </div>}
      {filtersOpen && <div className="lg:hidden" role="button" tabIndex={0} aria-label="Close filters" onClick={() => setFiltersOpen(false)} onKeyDown={e => { if (e.key === 'Escape') setFiltersOpen(false); }} className="sr-only">Close filters</div>}
    </>
  );
}
