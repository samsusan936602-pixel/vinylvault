'use client';
import { useState, useEffect } from 'react';
import Link from '@/components/ui/StaticLink';
import { useAuth } from '@/context/AuthContext';
import API from '@/lib/api';

export default function AccountPage() {
  const { user, logout, isLoggedIn } = useAuth();
  const [tab, setTab] = useState('orders');
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!isLoggedIn) { window.location.href = '/login?redirect=/account'; return; }
    API.getOrders().then(setOrders);
  }, [isLoggedIn]);

  if (!isLoggedIn) return null;

  return (
    <div className="pt-[120px] pb-20">
      <div className="max-w-container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10">
          <aside className="bg-cream-white rounded-lg p-6 lg:sticky lg:top-[100px] self-start">
            <div className="text-center pb-5 border-b border-walnut/10 mb-5">
              <div className="w-16 h-16 rounded-full bg-walnut text-cream-white flex items-center justify-center text-2xl font-bold mx-auto mb-3">{(user?.name || 'V').charAt(0).toUpperCase()}</div>
              <h2 className="font-semibold">{user?.name || 'Collector'}</h2>
              <p className="text-xs text-coffee">{user?.email}</p>
            </div>
            <ul className="space-y-1">
              {[['orders','Orders'],['profile','Profile'],['addresses','Addresses']].map(([k,l]) => (
                <li key={k}><button type="button" onClick={() => setTab(k)} className={`w-full text-left px-3.5 py-2.5 rounded text-sm transition-all ${tab === k ? 'bg-aged-paper text-walnut font-semibold' : 'text-coffee hover:bg-aged-paper'}`}>{l}</button></li>
              ))}
              <li><button type="button" onClick={() => logout().then(() => window.location.href = '/')} className="w-full text-left px-3.5 py-2.5 rounded text-sm text-coffee hover:bg-aged-paper">Logout</button></li>
            </ul>
          </aside>
          <div className="bg-cream-white rounded-lg p-8">
            {tab === 'orders' && (
              <div><h1 className="text-xl mb-6 pb-4 border-b border-walnut/10">Order History</h1>
                <h2 className="sr-only">Order list</h2>
                {orders.length === 0 ? <p className="text-coffee">No orders yet. <Link href="/shop" className="text-gold">Start shopping</Link></p> :
                  orders.map(o => <div key={o.id} className="p-4 border border-walnut/10 rounded-lg mb-3"><div className="flex justify-between mb-2"><strong>Order {o.id}</strong><span className="text-gold capitalize">{o.status || 'pending'}</span></div><p className="text-xs text-coffee">{new Date(o.createdAt).toLocaleDateString()} · ${o.totals?.total?.toFixed(2) || '0.00'}</p></div>)}
              </div>
            )}
            {tab === 'profile' && (
              <div><h2 className="text-xl mb-6 pb-4 border-b border-walnut/10">Profile Settings</h2>
                <div className="space-y-4"><label htmlFor="profile-name" className="sr-only">Full name</label><input id="profile-name" defaultValue={user?.name} placeholder="Full Name" className="w-full px-4 py-3 border border-walnut/15 rounded text-sm focus:border-gold focus:outline-none" /><label htmlFor="profile-email" className="sr-only">Email</label><input id="profile-email" defaultValue={user?.email} placeholder="Email" className="w-full px-4 py-3 border border-walnut/15 rounded text-sm focus:border-gold focus:outline-none" /><label htmlFor="profile-phone" className="sr-only">Phone number</label><input id="profile-phone" placeholder="Phone" className="w-full px-4 py-3 border border-walnut/15 rounded text-sm focus:border-gold focus:outline-none" /><button type="button" className="btn btn-primary">Save Changes</button></div>
              </div>
            )}
            {tab === 'addresses' && <div><h2 className="text-xl mb-6 pb-4 border-b border-walnut/10">Saved Addresses</h2><p className="text-coffee">No saved addresses yet. Add one at checkout.</p></div>}
          </div>
        </div>
      </div>
    </div>
  );
}
