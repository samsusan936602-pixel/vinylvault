'use client';
import { useState, useEffect } from 'react';
import Link from '@/components/ui/StaticLink';

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('vv_cookie_consent')) {
      const t = setTimeout(() => setShow(true), 1500);
      return () => clearTimeout(t);
    }
  }, []);

  const accept = () => { localStorage.setItem('vv_cookie_consent', 'accepted'); setShow(false); };
  const decline = () => { localStorage.setItem('vv_cookie_consent', 'declined'); setShow(false); };

  if (!show) return null;

  return (
    <div className="cookie-banner show">
      <p className="text-sm text-cream-white/80 flex-1 min-w-[300px]">We use cookies to enhance your browsing experience. By continuing to visit this site, you agree to our use of cookies. <Link href="/policies/cookie-policy" className="text-gold underline">Learn more</Link></p>
      <div className="flex gap-3">
        <button type="button" onClick={decline} className="btn btn-sm btn-ghost">Decline</button>
        <button type="button" onClick={accept} className="btn btn-sm btn-primary">Accept</button>
      </div>
    </div>
  );
}
