const GALLERY = [
  { img: '/images/products/VV-006-1.webp', user: '@vinyl_junction' },
  { img: '/images/products/VV-001-1.webp', user: '@analog_room' },
  { img: '/images/products/VV-021-1.webp', user: '@groove_hunter' },
  { img: '/images/products/VV-041-1.webp', user: '@thevinylshelf' },
  { img: '/images/products/VV-081-1.webp', user: '@recordlady' },
  { img: '/images/products/VV-091-1.webp', user: '@spindoctor' },
];

export default function Gallery() {
  return (
    <section className="py-24 bg-cream-white">
      <div className="max-w-container mx-auto px-6">
        <div className="text-center mb-14">
          <span className="section-eyebrow" data-aos="fade-up">Collector Setup Gallery</span>
          <h2 className="text-3xl md:text-4xl mb-4 text-espresso" data-aos="fade-up" data-aos-delay="100">Show Your Listening Space</h2>
          <p className="text-coffee text-base max-w-[600px] mx-auto" data-aos="fade-up" data-aos-delay="200">Real setups from real collectors. Tag #VinylVaultSetup to be featured.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {GALLERY.map((item, i) => (
            <div key={i} className="relative rounded-xl overflow-hidden cursor-pointer group aspect-[4/3] shadow-soft" data-aos="fade-up" data-aos-delay={i * 100}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.img} alt={`Collector setup ${i + 1}`} width={600} height={450} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-black/80 via-deep-black/20 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-cream-white text-sm font-semibold uppercase tracking-wider">{item.user}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
