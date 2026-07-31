import Link from '@/components/ui/StaticLink';

const CATS = [
  { slug: 'storage', name: 'Record Storage', desc: 'Crates, shelves & dividers for growing collections', img: '/images/products/VV-001-1.webp' },
  { slug: 'cleaning', name: 'Cleaning & Care', desc: 'Brushes, kits & stylus care for pristine sound', img: '/images/products/VV-021-1.webp' },
  { slug: 'display', name: 'Display', desc: 'Showcase your favorite album covers in style', img: '/images/products/VV-041-1.webp' },
  { slug: 'turntable', name: 'Turntable Setup', desc: 'Mats, weights & isolation pads for better sound', img: '/images/products/VV-061-1.webp' },
];

export default function CategoryGrid() {
  return (
    <section className="py-24 lg:py-[100px] bg-cream">
      <div className="max-w-container mx-auto px-6">
        <div className="text-center mb-14">
          <span className="section-eyebrow" data-aos="fade-up">Shop By Category</span>
          <h2 className="text-3xl md:text-4xl mb-4 text-espresso" data-aos="fade-up" data-aos-delay="100">Everything For Your Collection</h2>
          <p className="text-coffee text-base max-w-[600px] mx-auto" data-aos="fade-up" data-aos-delay="200">From storage solutions to cleaning kits, display stands to turntable accessories — we&apos;ve got your vinyl covered.</p>
        </div>
        <div className="archive-category-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"> 
          {CATS.map((cat, i) => (
            <Link key={cat.slug} href={`/category/${cat.slug}`} className="cat-card relative h-[380px] group transition-all duration-500" data-aos="zoom-in" data-aos-delay={i * 100}>
              <div className="absolute inset-0 rounded-xl overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={cat.img} alt={cat.name} width={400} height={380} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="absolute inset-0 rounded-xl flex flex-col justify-end p-8 z-[2]">
                <h3 className="text-cream-white text-2xl mb-2 relative z-10">{cat.name}</h3>
                <p className="text-cream/70 text-sm mb-4 translate-y-2.5 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 relative z-10">{cat.desc}</p>
                <span className="text-gold text-xs font-semibold uppercase tracking-wider flex items-center gap-2 group-hover:gap-4 transition-all relative z-10">Explore <span>&rarr;</span></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
