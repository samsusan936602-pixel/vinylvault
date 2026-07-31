'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from '@/components/ui/StaticLink';
import { useSearchParams } from 'next/navigation';
import API from '@/lib/api';

function OrderConfirmationContent() {
  const searchParams = useSearchParams();
  const [order, setOrder] = useState(undefined);
  const orderId = searchParams.get('order');

  useEffect(() => { if (orderId) API.getOrder(orderId).then(setOrder); else setOrder(null); }, [orderId]);

  if (order === undefined) return <div className="pt-[140px] text-center"><span className="sr-only">Loading order confirmation</span><div className="w-10 h-10 border-[3px] border-gold/20 border-t-gold rounded-full animate-spin mx-auto" /></div>;
  if (!order) return <div className="pt-[120px] pb-20"><div className="max-w-container mx-auto px-6 text-center py-20"><h1 className="text-3xl mb-3">No order confirmation found</h1><p className="text-coffee mb-6">Place an order from checkout to see its confirmation.</p><Link href="/shop" className="btn btn-primary">Browse the shop</Link></div></div>;
  return <div className="pt-[120px] pb-20"><div className="max-w-[760px] mx-auto px-6 text-center"><div className="w-14 h-14 mx-auto mb-5 rounded-full bg-success-green text-cream-white flex items-center justify-center text-3xl" aria-hidden="true">&#10003;</div><h1 className="text-3xl mb-3">Order received</h1><p className="text-coffee mb-8">Thanks, {order.customer.firstName}. Your demo order <strong>{order.id}</strong> has been saved.</p><div className="bg-cream-white text-left rounded-lg p-6 mb-8"><h2 className="text-xl mb-4">Order summary</h2><p className="text-sm text-coffee">{order.items.reduce((count, item) => count + item.qty, 0)} item(s) · ${order.totals.total.toFixed(2)}</p></div><div className="flex justify-center gap-3 flex-wrap"><Link href="/account" className="btn btn-primary">View account</Link><Link href="/shop" className="btn btn-ghost">Continue shopping</Link></div></div></div>;
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<div className="pt-[140px] text-center"><div className="w-10 h-10 border-[3px] border-gold/20 border-t-gold rounded-full animate-spin mx-auto" /></div>}>
      <OrderConfirmationContent />
    </Suspense>
  );
}
