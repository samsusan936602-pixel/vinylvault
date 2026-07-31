import Link from '@/components/ui/StaticLink';
import { COMPANY } from '@/lib/constants';

export default function PolicyPage({ title, updated, children }) {
  return (
    <>
      <section className="bg-deep-black text-center pt-[140px] pb-16 relative overflow-hidden">
        <h1 className="text-cream-white text-4xl mb-3">{title}</h1>
        <div className="text-xs text-cream/50">
          <Link href="/" className="text-gold">Home</Link> <span>/</span> <span>{title}</span>
        </div>
      </section>
      <section className="py-20">
        <div className="max-w-[840px] mx-auto px-6">
          <p className="text-center text-coffee text-sm mb-12">Last updated: {updated || 'January 1, 2026'}</p>
          <div className="prose prose-sm max-w-none text-coffee leading-relaxed [&_h2]:text-walnut [&_h2]:text-2xl [&_h2]:mt-10 [&_h2]:mb-4 [&_h3]:text-walnut [&_h3]:text-lg [&_h3]:mt-7 [&_h3]:mb-3 [&_p]:mb-4 [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_li]:mb-1.5 [&_a]:text-gold [&_a]:underline [&_strong]:text-espresso">
            {children}
          </div>
          <div className="bg-aged-paper rounded-lg p-7 mt-10">
            <h3 className="text-walnut text-lg mt-0 mb-3">{COMPANY.name}</h3>
            <p className="text-sm text-coffee mb-1">1234 Walnut Street, Suite 200</p>
            <p className="text-sm text-coffee mb-1">Denver, Colorado 80202, United States</p>
            <p className="text-sm text-coffee mb-1">Email: {COMPANY.email}</p>
            <p className="text-sm text-coffee mb-1">Phone: {COMPANY.phone}</p>
            <p className="text-sm text-coffee">{COMPANY.hours}</p>
          </div>
        </div>
      </section>
    </>
  );
}
