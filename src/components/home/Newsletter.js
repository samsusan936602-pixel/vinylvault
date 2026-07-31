'use client';
import { useState } from 'react';
import { useToast } from '@/context/ToastContext';
import API from '@/lib/api';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { show } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      await API.subscribe(email);
      show('Successfully subscribed! Check your inbox.', 'success');
      setEmail('');
    } catch {
      show('Subscription failed. Please try again.', 'error');
    }
    setLoading(false);
  };

  return (
    <section className="bg-aged-paper py-20 text-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-5" style={{ background: 'repeating-linear-gradient(90deg, rgba(201,169,97,0.1) 0 1px, transparent 1px 14px)' }} />
      <div className="max-w-[560px] mx-auto px-6 relative z-[2]" data-aos="zoom-in">
        <h2 className="text-2xl mb-3 text-espresso">Join The VinylVault Community</h2>
        <p className="text-coffee mb-8">Get care tips, new arrivals, and collector-only offers. No spam, just vinyl love.</p>
        <form onSubmit={handleSubmit} className="flex gap-3 max-w-[480px] mx-auto flex-col sm:flex-row">
          <label htmlFor="newsletter-email" className="sr-only">Email address</label>
          <input id="newsletter-email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" required className="flex-1 px-5 py-4 border-2 border-walnut/15 rounded-xl bg-cream-white text-sm text-espresso focus:outline-none focus:border-gold" />
          <button type="submit" disabled={loading} className="btn btn-primary whitespace-nowrap">{loading ? 'Subscribing...' : 'Subscribe'}</button>
        </form>
      </div>
    </section>
  );
}
