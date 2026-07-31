'use client';

import { useEffect, useState } from 'react';
import Link from '@/components/ui/StaticLink';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import API from '@/lib/api';
import PaymentMarks from '@/components/ui/PaymentMarks';

const fieldClass = 'w-full px-4 py-3 border border-walnut/15 rounded bg-cream-white text-sm focus:border-gold focus:outline-none';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clear, loading } = useCart();
  const { show } = useToast();
  const [products, setProducts] = useState([]);
  const [processing, setProcessing] = useState(false);

  useEffect(() => { fetch('/data/products.json').then(response => response.json()).then(setProducts); }, []);

  const cartProducts = items.map(item => ({ ...item, product: products.find(product => product.id === item.productId) })).filter(item => item.product);
  const subtotal = cartProducts.reduce((total, item) => total + item.product.price * item.qty, 0);
  const shipping = subtotal >= 50 ? 0 : 7.99;
  const tax = subtotal * 0.029;
  const total = subtotal + shipping + tax;

  const handleSubmit = async event => {
    event.preventDefault();
    if (!cartProducts.length) { show('Your cart is empty. Add an item before checking out.', 'error'); return; }
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const formData = new FormData(form);
    setProcessing(true);
    try {
      const response = await API.createOrder({
        customer: { email: formData.get('email'), phone: formData.get('phone'), firstName: formData.get('firstName'), lastName: formData.get('lastName') },
        shipping: { address: formData.get('address'), city: formData.get('city'), state: formData.get('state'), zip: formData.get('zip'), country: 'United States' },
        items,
        totals: { subtotal, shipping, tax, total },
      });
      await clear();
      router.push(`/order-confirmation?order=${encodeURIComponent(response.order.id)}`);
    } catch {
      show('Order failed. Please try again.', 'error');
      setProcessing(false);
    }
  };

  if (!loading && products.length && !cartProducts.length) {
    return <div className="pt-[120px] pb-20"><div className="max-w-container mx-auto px-6 text-center py-20"><h1 className="text-3xl mb-3">Your cart is empty</h1><p className="text-coffee mb-6">Add an accessory before continuing to checkout.</p><Link href="/shop" className="btn btn-primary">Browse the shop</Link></div></div>;
  }

  return (
    <div className="pt-[120px] pb-20">
      <div className="max-w-container mx-auto px-6">
        <h1 className="text-3xl mb-10">Checkout</h1>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-10">
          <form onSubmit={handleSubmit} className="bg-cream-white rounded-lg p-8 space-y-10">
            <fieldset><legend className="text-xl mb-5 flex items-center gap-3"><span className="w-8 h-8 rounded-full bg-walnut text-cream-white flex items-center justify-center text-sm">1</span> Contact Information</legend><div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4"><div><label htmlFor="first-name" className="sr-only">First name</label><input id="first-name" name="firstName" placeholder="First Name *" required className={fieldClass} /></div><div><label htmlFor="last-name" className="sr-only">Last name</label><input id="last-name" name="lastName" placeholder="Last Name *" required className={fieldClass} /></div></div><div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><label htmlFor="checkout-email" className="sr-only">Email address</label><input id="checkout-email" name="email" type="email" placeholder="Email *" required className={fieldClass} /></div><div><label htmlFor="phone" className="sr-only">Phone number</label><input id="phone" name="phone" type="tel" placeholder="Phone *" required className={fieldClass} /></div></div></fieldset>
            <fieldset><legend className="text-xl mb-5 flex items-center gap-3"><span className="w-8 h-8 rounded-full bg-walnut text-cream-white flex items-center justify-center text-sm">2</span> Shipping Address</legend><label htmlFor="address" className="sr-only">Street address</label><input id="address" name="address" placeholder="Street Address *" required className={`${fieldClass} mb-4`} /><div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4"><div><label htmlFor="city" className="sr-only">City</label><input id="city" name="city" placeholder="City *" required className={fieldClass} /></div><div><label htmlFor="state" className="sr-only">State</label><select id="state" name="state" required defaultValue="" className={fieldClass}><option value="" disabled>Select State</option><option value="CO">Colorado</option><option value="CA">California</option><option value="NY">New York</option><option value="TX">Texas</option><option value="WA">Washington</option><option value="Other">Other U.S. state</option></select></div></div><div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><label htmlFor="zip" className="sr-only">ZIP code</label><input id="zip" name="zip" placeholder="ZIP Code *" pattern="[0-9]{5}" required className={fieldClass} /></div><div><label htmlFor="country" className="sr-only">Country</label><input id="country" value="United States" readOnly className={`${fieldClass} bg-aged-paper`} /></div></div></fieldset>
            <fieldset><legend className="text-xl mb-5 flex items-center gap-3"><span className="w-8 h-8 rounded-full bg-walnut text-cream-white flex items-center justify-center text-sm">3</span> Shipping Method</legend><label className="flex items-center justify-between p-4 border-2 border-gold rounded cursor-pointer"><span className="flex items-center gap-3"><input type="radio" id="shipping-standard" name="shipping" value="standard" defaultChecked /><label htmlFor="shipping-standard"><strong className="text-sm">Standard Shipping</strong><span className="block text-xs text-coffee">3–5 business days</span></label></span><span className="font-bebas text-xl text-walnut">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span></label></fieldset>
            <fieldset><legend className="text-xl mb-5 flex items-center gap-3"><span className="w-8 h-8 rounded-full bg-walnut text-cream-white flex items-center justify-center text-sm">4</span> Payment Method</legend><p className="text-sm text-coffee">Payment collection is a storefront demo; do not enter a real card number.</p><PaymentMarks className="mt-4" /></fieldset>
            <div className="flex items-start gap-2.5 text-sm text-coffee"><input type="checkbox" id="agree-terms" required className="mt-1 accent-gold" /><label htmlFor="agree-terms">I agree to the <Link href="/policies/terms" className="text-gold underline">Terms of Service</Link> and <Link href="/policies/returns" className="text-gold underline">7-Day Return Policy</Link>.</label></div>
            <button type="submit" disabled={processing || !cartProducts.length} className="btn btn-primary btn-lg btn-block disabled:opacity-50">{processing ? 'Processing...' : 'Place Demo Order'}</button>
          </form>
          <aside aria-label="Order summary" className="bg-cream-white rounded-lg p-7 lg:sticky lg:top-[100px] self-start"><h2 className="text-xl mb-5 pb-4 border-b border-walnut/10">Order Summary</h2><div className="max-h-[300px] overflow-y-auto mb-5 space-y-3">{cartProducts.map(item => <div key={item.productId} className="flex items-center gap-3 pb-3 border-b border-walnut/6"><img src={item.product.images[0]} alt={item.product.name} width={56} height={56} className="w-14 h-14 rounded object-cover" /><div className="flex-1"><h3 className="text-xs font-semibold">{item.product.name}</h3><p className="text-xs text-coffee">Qty: {item.qty}</p></div><span className="font-bebas text-walnut" aria-label={`Price: $${(item.product.price * item.qty).toFixed(2)}`}>${(item.product.price * item.qty).toFixed(2)}</span></div>)}</div><div className="space-y-3.5"><div className="flex justify-between text-sm"><span className="text-coffee">Subtotal</span><span className="font-semibold">${subtotal.toFixed(2)}</span></div><div className="flex justify-between text-sm"><span className="text-coffee">Shipping</span><span className="font-semibold">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span></div><div className="flex justify-between text-sm"><span className="text-coffee">Estimated tax</span><span className="font-semibold">${tax.toFixed(2)}</span></div><div className="flex justify-between pt-4 mt-4 border-t border-walnut/10 font-bold"><span>Total</span><span className="font-bebas text-2xl text-walnut">${total.toFixed(2)}</span></div></div></aside>
        </div>
      </div>
    </div>
  );
}
