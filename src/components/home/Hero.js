import Link from '@/components/ui/StaticLink';

export default function Hero() {
  return (
    <section className="archive-hero relative isolate overflow-hidden bg-deep-black text-cream-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_14%,rgba(201,169,97,0.16),transparent_26%),linear-gradient(112deg,#15110D_0%,#15110D_56%,#2B1810_100%)]" />

      <div className="relative mx-auto grid min-h-[760px] max-w-container grid-cols-1 lg:min-h-[690px] lg:grid-cols-[minmax(0,1.04fr)_minmax(420px,0.96fr)]">
        <div className="flex items-center px-6 pb-12 pt-28 sm:px-10 sm:pb-16 sm:pt-32 lg:px-16 lg:py-20 xl:px-24">
          <div className="max-w-[630px]">
            <p className="mb-7 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.32em] text-gold sm:text-xs" data-aos="fade-up">
              <span className="h-px w-9 bg-gold/80" />
              VinylVault / collector&apos;s edition
            </p>
            <h1 className="max-w-[600px] font-serif text-[clamp(3rem,7vw,6.25rem)] font-medium leading-[0.9] tracking-[-0.055em] text-cream-white" data-aos="fade-up" data-aos-delay="100">
              Keep the
              <span className="block text-gold">good stuff.</span>
            </h1>
            <p className="mt-8 max-w-[480px] text-base leading-7 text-cream/75 sm:text-lg" data-aos="fade-up" data-aos-delay="180">
              Considered storage, care, and display pieces for the records that have earned their place.
            </p>
            <div className="mt-10 flex flex-wrap gap-3" data-aos="fade-up" data-aos-delay="260">
              <Link href="/shop" className="btn btn-primary btn-lg">Explore collection</Link>
              <Link href="/about" className="btn btn-outline btn-lg">Why VinylVault</Link>
            </div>
            <div className="mt-14 grid max-w-[510px] grid-cols-3 border-t border-cream-white/15 pt-5 text-[10px] font-medium uppercase tracking-[0.16em] text-cream/55 sm:text-xs" data-aos="fade-up" data-aos-delay="340">
              <span>Built to keep</span>
              <span className="border-x border-cream-white/15 px-4 text-center">Made for ritual</span>
              <span className="pl-4 text-right">For the long listen</span>
            </div>
          </div>
        </div>

        <div className="relative min-h-[440px] overflow-hidden border-t border-cream-white/10 lg:min-h-0 lg:border-l lg:border-t-0">
          <img
            src="/images/hero/vinylvault-listening-room.png"
            alt="A warm walnut listening room with a turntable and vinyl collection"
            className="absolute inset-0 h-full w-full object-cover object-center"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep-black/45 via-transparent to-deep-black/10 lg:bg-gradient-to-r lg:from-deep-black/35 lg:via-transparent lg:to-transparent" />
          <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between border-t border-cream-white/25 pt-3 text-[10px] font-medium uppercase tracking-[0.22em] text-cream/75 sm:bottom-7 sm:left-8 sm:right-8">
            <span>Listening room / 01</span>
            <span className="text-gold">VinylVault</span>
          </div>
        </div>
      </div>
    </section>
  );
}
