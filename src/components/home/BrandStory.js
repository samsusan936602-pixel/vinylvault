import Link from '@/components/ui/StaticLink';

export default function BrandStory() {
  return (
    <section className="bg-walnut text-cream-white py-[120px] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ background: 'radial-gradient(circle at 80% 20%, rgba(201,169,97,0.4), transparent 40%)' }} />
      <div className="max-w-container mx-auto px-6 relative z-[2]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div data-aos="fade-right">
            <span className="section-eyebrow">Our Story</span>
            <h2 className="text-cream-white italic mb-6 text-3xl md:text-4xl leading-tight">
              More Than Music.
              <em className="not-italic text-gold block">It&apos;s A Collection Of Memories.</em>
            </h2>
            <p className="text-cream/75 text-lg mb-4 leading-relaxed">Every record tells a story — not just through its grooves, but through the moments it captures. The first album you bought. The sleeve you framed. The crate you carried from apartment to apartment.</p>
            <p className="text-cream/75 text-lg mb-4 leading-relaxed">At VinylVault, we build the accessories that protect those stories. From handcrafted storage crates to precision cleaning tools, every product is designed for collectors who understand that vinyl isn&apos;t just a format — it&apos;s a legacy.</p>
            <Link href="/about" className="btn btn-primary mt-6">Read Our Story</Link>
          </div>
          <div className="h-[500px] rounded-2xl overflow-hidden shadow-card" data-aos="fade-left">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/products/VV-006-1.webp" alt="Vinyl collection display" width={800} height={500} loading="lazy" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
