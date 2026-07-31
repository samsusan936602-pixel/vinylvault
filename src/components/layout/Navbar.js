'use client';
import { useState, useEffect } from 'react';
import Link from '@/components/ui/StaticLink';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop', hasDropdown: true },
  { href: '/learn', label: 'Learn' },
  { href: '/about', label: 'About' },
  { href: '/policies/contact', label: 'Contact' },
];

const DROPDOWN = [
  { href: '/category/storage', label: 'Record Storage' },
  { href: '/category/cleaning', label: 'Cleaning & Maintenance' },
  { href: '/category/display', label: 'Display & Collection' },
  { href: '/category/turntable', label: 'Turntable Accessories' },
  { href: '/category/listening-room', label: 'Listening Room' },
  { href: '/category/gifts', label: 'Vinyl Gifts' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const { count } = useCart();
  const { isLoggedIn } = useAuth();
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => { setMobileOpen(false); setShopOpen(false); }, [pathname]);

  const cartLabel = count > 0
    ? 'Open cart, ' + count + (count > 1 ? ' items' : ' item')
    : 'Open cart, empty';

  return (
    <nav aria-label="Primary navigation" className={`record-nav fixed top-0 left-0 right-0 h-[72px] z-[1000] flex items-center transition-all duration-300 ${scrolled ? 'glass-dark border-b border-gold/20' : 'glass border-b border-walnut/10'}`}> 
      <div className="max-w-container mx-auto px-3 sm:px-6 w-full flex items-center justify-between"> 
        <Link href="/" className={`font-serif text-2xl font-bold transition-colors ${scrolled ? 'text-cream-white' : 'text-walnut'}`}>
          Vinyl<span className="text-gold">Vault</span>
        </Link>

        {/* Desktop menu */}
        <ul className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <li key={link.href} className="relative group">
              {link.hasDropdown ? (
                <div className="flex items-center">
                  <Link href={link.href} className={`nav-link ${scrolled ? '!text-cream-white' : ''}`}>{link.label}</Link>
                  <button type="button" aria-label="Toggle Shop categories" aria-expanded={shopOpen} aria-controls="shop-categories" onClick={() => setShopOpen(open => !open)} onKeyDown={event => event.key === 'Escape' && setShopOpen(false)} className={`ml-1 p-1 ${scrolled ? 'text-cream-white' : 'text-walnut'}`}>
                    <span aria-hidden="true">&#8964;</span>
                  </button>
                </div>
              ) : (
                <Link href={link.href} className={`nav-link ${scrolled ? '!text-cream-white' : ''}`}>{link.label}</Link>
              )}
              {link.hasDropdown && (
                <div id="shop-categories" onKeyDown={event => event.key === 'Escape' && setShopOpen(false)} className={`absolute top-full left-1/2 -translate-x-1/2 translate-y-2.5 min-w-[220px] rounded-xl shadow-card ${scrolled ? 'bg-deep-black' : 'bg-cream-white'} p-3 ${shopOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible'} group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 border border-walnut/10`}>
                  {DROPDOWN.map(d => (
                    <Link key={d.href} href={d.href} className={`block px-4 py-2.5 text-sm font-medium rounded-lg transition-all hover:bg-aged-paper hover:text-gold hover:pl-5 ${scrolled ? 'text-cream-white' : 'text-walnut'}`}>{d.label}</Link>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-1 sm:gap-4"> 
          <Link href="/shop" aria-label="Search and browse products" className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all hover:bg-gold/15 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${scrolled ? 'text-cream-white' : 'text-walnut'}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          </Link>
          <Link href={isLoggedIn ? '/account' : '/login'} aria-label={isLoggedIn ? 'Open account page' : 'Sign in to your account'} className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all hover:bg-gold/15 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${scrolled ? 'text-cream-white' : 'text-walnut'}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </Link>
          <Link href="/cart" aria-label={cartLabel} className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all hover:bg-gold/15 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold relative ${scrolled ? 'text-cream-white' : 'text-walnut'}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
            {count > 0 && <span className="absolute top-0.5 right-0.5 bg-gold text-deep-black text-[10px] font-bold w-[18px] h-[18px] rounded-full flex items-center justify-center" aria-hidden="true">{count}</span>}
          </Link>
          <button type="button" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setMobileOpen(!mobileOpen)} className={`lg:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5 rounded-xl ${scrolled ? 'text-cream-white' : 'text-walnut'}`}>
            <span className={`w-6 h-0.5 bg-current transition-all ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} aria-hidden="true"></span>
            <span className={`w-6 h-0.5 bg-current transition-all ${mobileOpen ? 'opacity-0' : ''}`} aria-hidden="true"></span>
            <span className={`w-6 h-0.5 bg-current transition-all ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} aria-hidden="true"></span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div id="mobile-navigation" className="record-nav-mobile lg:hidden fixed top-[72px] left-0 right-0 bottom-0 h-[calc(100dvh-72px)] glass-dark p-10 overflow-y-auto z-[999]"> 
          <ul className="flex flex-col gap-6">
            {NAV_LINKS.map(link => (
              <li key={link.href}>
                <Link href={link.href} className="text-cream-white text-lg font-medium uppercase tracking-wider">{link.label}</Link>
                {link.hasDropdown && (
                  <ul className="mt-3 pl-6 flex flex-col gap-3">
                    {DROPDOWN.map(d => (
                      <li key={d.href}><Link href={d.href} className="text-cream-white/70 text-sm">{d.label}</Link></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
