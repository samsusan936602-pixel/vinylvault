import Link from '@/components/ui/StaticLink';

export const metadata = { title: 'About Us — VinylVault', description: 'About VinylVault — premium accessories for vinyl collectors.', alternates: { canonical: '/about/' }, openGraph: { images: ['/images/og/vinylvault-og.svg'] } };

export default function AboutPage() {
  return (
    <>
      <section className="bg-walnut text-center py-[140px] text-cream-white">
        <h1 className="text-cream-white text-4xl mb-4" data-aos="fade-up">Our Story</h1>
        <p className="text-cream/70" data-aos="fade-up">Preserve the sound. Protect the collection.</p>
      </section>
      <section className="py-20">
        <div className="max-w-container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div data-aos="fade-right">
              <span className="section-eyebrow">Our Mission</span>
              <h2 className="text-3xl mb-5">Built By Collectors, For Collectors</h2>
              <p className="text-coffee leading-relaxed mb-4">VinylVault was born from a simple frustration: the lack of premium, well-crafted accessories for people who truly care about their record collections. We&apos;re not just sellers — we&apos;re collectors ourselves.</p>
              <p className="text-coffee leading-relaxed mb-4">Our founder started with a single crate of records in a Denver apartment. Ten years and 2,000 albums later, the need for proper storage, cleaning, and display solutions became undeniable.</p>
              <p className="text-coffee leading-relaxed">We believe vinyl is more than a format. It&apos;s a ritual. Our accessories exist to protect that ritual.</p>
            </div>
            <div className="rounded-2xl overflow-hidden aspect-[4/3]" data-aos="fade-left">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/products/VV-061-1.webp" alt="Turntable accessory setup" width={800} height={600} loading="lazy" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-aged-paper py-20">
        <div className="max-w-container mx-auto px-6">
          <div className="text-center mb-12"><span className="section-eyebrow">What We Stand For</span><h2 className="text-3xl">Our Core Values</h2></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              ['Collector-Grade Quality','Every product meets our strict standards for materials, craftsmanship, and durability.'],
              ['Honest Pricing','Premium quality doesn\'t require luxury markups. We work directly with manufacturers.'],
              ['7-Day Guarantee','If it\'s not right, send it back within 7 days. No questions, no hassle.'],
              ['Made For Real Life','Our products are designed for daily use in real listening rooms.'],
              ['Free U.S. Shipping','Every order over $50 ships free, anywhere in the United States.'],
              ['Community First','We\'re part of the vinyl community. We support local record stores and events.'],
            ].map(([title, desc], i) => (
              <div key={i} className="text-center" data-aos="fade-up" data-aos-delay={i * 100}>
                <div className="w-18 h-18 mx-auto mb-5 w-[72px] h-[72px] flex items-center justify-center rounded-full bg-walnut text-gold">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
                </div>
                <h4 className="mb-2.5">{title}</h4>
                <p className="text-coffee text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-deep-black text-cream-white py-20">
        <div className="max-w-container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="rounded-2xl overflow-hidden aspect-[4/3]" data-aos="fade-right">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/products/VV-001-1.webp" alt="Walnut record storage crate" width={800} height={600} loading="lazy" className="w-full h-full object-cover" />
            </div>
            <div data-aos="fade-left">
              <span className="section-eyebrow text-gold">Company Info</span>
              <h2 className="text-cream-white text-3xl mb-5">VinylVault LLC</h2>
              <p className="text-cream/70 leading-relaxed mb-4">VinylVault LLC is a Colorado-based company headquartered in Denver. We are a music hobby accessories and collection storage products retailer. We do not sell records, music, or audio content.</p>
              <div className="mt-6 p-6 bg-gold/10 rounded-lg border-l-[3px] border-gold">
                <p className="text-cream/80 text-sm m-0">
                  <strong className="text-cream-white">VinylVault LLC</strong><br/>
                  1234 Walnut Street, Suite 200<br/>
                  Denver, Colorado 80202, United States<br/>
                  Email: support@vinylvault.com<br/>
                  Phone: +1 (303) 555-0199<br/>
                  Hours: Mon-Fri, 9AM-5PM Mountain Time
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
