'use client';
import Link from '@/components/ui/StaticLink';
import { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';

export default function CartPage() {
  const { items, update, remove, loading } = useCart();
  const { show } = useToast();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('/data/products.json').then(r => r.json()).then(setProducts);
  }, []);

  const cartProducts = items.map(item => {
    const p = products.find(x => x.id === item.productId);
    return { ...item, product: p };
  }).filter(x => x.product);

  const subtotal = cartProducts.reduce((s, i) => s + i.product.price * i.qty, 0);
  const shipping = subtotal >= 50 ? 0 : 7.99;
  const tax = subtotal * 0.029;
  const total = subtotal + shipping + tax;

  if (loading) return <div className="pt-[120px] text-center"><div className="w-10 h-10 border-[3px] border-gold/20 border-t-gold rounded-full animate-spin mx-auto" /></div>;

  return (
    <div className="pt-[120px] pb-20">
      <div className="max-w-container mx-auto px-6">
        <h1 className="text-3xl mb-10">Your Cart</h1>

        {cartProducts.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-xl text-coffee mb-3">Your cart is empty</h2>
            <p className="text-coffee mb-6">Discover premium accessories for your vinyl collection.</p>
            <Link href="/shop" className="btn btn-primary">Explore Products</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10">
            <div className="bg-cream-white rounded-lg overflow-hidden">
              {cartProducts.map(item => (
                <div key={item.productId} className="grid grid-cols-1 sm:grid-cols-[3fr_1fr_1fr_1fr_40px] gap-4 p-5 border-b border-walnut/6 items-center">
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded overflow-hidden bg-aged-paper flex-shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.product.images[0]} alt={item.product.name} width={80} height={80} loading="lazy" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold"><Link href={`/product/${item.product.id}`} className="hover:text-gold">{item.product.name}</Link></h3>
                      <p className="text-xs text-coffee">{item.variant ? Object.entries(item.variant).map(([k, v]) => `${k}: ${v}`).join(', ') : 'Standard'}</p>
                    </div>
                  </div>
                  <div className="font-bebas text-lg text-walnut">${item.product.price.toFixed(2)}</div>
                  <div className="flex items-center border border-walnut/15 rounded w-fit">
                    <button type="button" aria-label={`Decrease quantity for ${item.product.name}`} onClick={() => update(item.productId, item.qty - 1)} className="w-8 h-8 flex items-center justify-center text-walnut">-</button>
                    <span className="w-9 text-center text-sm font-semibold">{item.qty}</span>
                    <button type="button" aria-label={`Increase quantity for ${item.product.name}`} onClick={() => update(item.productId, item.qty + 1)} className="w-8 h-8 flex items-center justify-center text-walnut">+</button>
                  </div>
                  <div className="font-bebas text-lg text-walnut">${(item.product.price * item.qty).toFixed(2)}</div>
                  <button type="button" onClick={() => { remove(item.productId); show('Item removed from cart', 'success'); }} className="text-coffee text-xl hover:text-alert-red" aria-label={`Remove ${item.product.name}`}>&times;</button>
                </div>
              ))}
            </div>

            <div className="bg-cream-white rounded-lg p-7 lg:sticky lg:top-[100px] self-start">
              <h2 className="text-xl mb-6 pb-4 border-b border-walnut/10">Order Summary</h2>
              <div className="flex justify-between mb-3.5 text-sm"><span className="text-coffee">Subtotal</span><span className="font-semibold">${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between mb-3.5 text-sm"><span className="text-coffee">Shipping</span><span className="font-semibold">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span></div>
              <div className="flex justify-between mb-3.5 text-sm"><span className="text-coffee">Tax (CO)</span><span className="font-semibold">${tax.toFixed(2)}</span></div>
              <div className="flex justify-between pt-4 mt-4 border-t border-walnut/10 text-base font-bold">
                <span>Total</span>
                <span className="font-bebas text-2xl text-walnut">${total.toFixed(2)}</span>
              </div>
              <Link href="/checkout" className="btn btn-primary btn-block btn-lg mt-6">Proceed to Checkout</Link>
              <Link href="/shop" className="btn btn-ghost btn-block mt-3">Continue Shopping</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
