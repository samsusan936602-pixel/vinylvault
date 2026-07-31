import Link from '@/components/ui/StaticLink';
import PaymentMarks from '@/components/ui/PaymentMarks';

export default function Footer() {
  return (
    <footer className="bg-deep-black text-cream-white pt-20 pb-8">
      <div className="max-w-container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div>
            <h2 className="text-cream-white text-xl mb-4">Vinyl<span className="text-gold">Vault</span></h2>
            <p className="text-cream-white/60 text-sm leading-relaxed mb-6 max-w-xs">Premium accessories for vinyl collectors. Preserve the sound. Protect the collection.</p>
            <Link href="/policies/contact" className="text-sm text-gold underline underline-offset-4">Contact customer care</Link>
          </div>
          <div>
            <h3 className="text-cream-white text-sm uppercase tracking-wider mb-5 font-sans font-semibold">Shop</h3>
            <ul className="space-y-2.5">
              <li><Link href="/category/storage" className="text-cream-white/60 text-sm hover:text-gold transition-colors">Record Storage</Link></li>
              <li><Link href="/category/cleaning" className="text-cream-white/60 text-sm hover:text-gold transition-colors">Cleaning &amp; Care</Link></li>
              <li><Link href="/category/display" className="text-cream-white/60 text-sm hover:text-gold transition-colors">Display</Link></li>
              <li><Link href="/category/turntable" className="text-cream-white/60 text-sm hover:text-gold transition-colors">Turntable</Link></li>
              <li><Link href="/category/listening-room" className="text-cream-white/60 text-sm hover:text-gold transition-colors">Listening Room</Link></li>
              <li><Link href="/category/gifts" className="text-cream-white/60 text-sm hover:text-gold transition-colors">Gifts</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-cream-white text-sm uppercase tracking-wider mb-5 font-sans font-semibold">Support</h3>
            <ul className="space-y-2.5">
              <li><Link href="/policies/contact" className="text-cream-white/60 text-sm hover:text-gold transition-colors">Contact Us</Link></li>
              <li><Link href="/policies/shipping" className="text-cream-white/60 text-sm hover:text-gold transition-colors">Shipping Policy</Link></li>
              <li><Link href="/policies/returns" className="text-cream-white/60 text-sm hover:text-gold transition-colors">Return Policy</Link></li>
              <li><Link href="/policies/faq" className="text-cream-white/60 text-sm hover:text-gold transition-colors">FAQ</Link></li>
              <li><Link href="/policies/warranty" className="text-cream-white/60 text-sm hover:text-gold transition-colors">Warranty</Link></li>
              <li><Link href="/learn" className="text-cream-white/60 text-sm hover:text-gold transition-colors">Learn Center</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-cream-white text-sm uppercase tracking-wider mb-5 font-sans font-semibold">Company</h3>
            <ul className="space-y-2.5">
              <li><Link href="/about" className="text-cream-white/60 text-sm hover:text-gold transition-colors">About Us</Link></li>
              <li><Link href="/policies/privacy" className="text-cream-white/60 text-sm hover:text-gold transition-colors">Privacy Policy</Link></li>
              <li><Link href="/policies/terms" className="text-cream-white/60 text-sm hover:text-gold transition-colors">Terms of Service</Link></li>
              <li><Link href="/policies/accessibility" className="text-cream-white/60 text-sm hover:text-gold transition-colors">Accessibility</Link></li>
              <li><Link href="/policies/cookie-policy" className="text-cream-white/60 text-sm hover:text-gold transition-colors">Cookie Policy</Link></li>
              <li><Link href="/policies/ccpa-notice" className="text-cream-white/60 text-sm hover:text-gold transition-colors">Do Not Sell My Info</Link></li>
            </ul>
          </div>
        </div>
        <div className="text-center py-2">
          <Link href="/policies/ccpa-notice" className="text-xs text-cream-white/40 hover:text-gold transition-colors">Do Not Sell My Personal Information</Link>
        </div>
        <div className="border-t border-cream-white/10 pt-8 flex justify-between items-center flex-wrap gap-5">
          <div>
            <p className="text-cream-white/50 text-xs">&copy; 2026 VinylVault LLC. All Rights Reserved.</p>
            <p className="text-cream-white/40 text-xs mt-1">VinylVault LLC, 1234 Walnut Street, Suite 200, Denver, Colorado 80202, United States. We do not sell records. We sell vinyl care &amp; storage accessories.</p>
          </div>
          <PaymentMarks className="max-w-full flex-wrap justify-start sm:justify-end" />
        </div>
      </div>
    </footer>
  );
}
