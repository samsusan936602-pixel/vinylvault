const VALUES = [
  { title: 'Free U.S. Shipping', desc: 'On orders over $50', icon: 'M1 3h15v13H1zM16 8h4l3 3v5h-7z M5.5 18.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z M18.5 18.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z' },
  { title: '7-Day Returns', desc: 'Hassle-free policy', icon: 'M9 11l3 3L22 4 M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1 2-2h11' },
  { title: 'Collector Grade', desc: 'Premium materials', icon: 'M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5' },
  { title: 'Expert Support', desc: 'Mon-Fri, 9-5 MT', icon: 'M12 12m10 0a10 10 0 1 0-20 0 10 10 0 0 0 20 0 M12 6v6l4 2' },
];

export default function ValuesBar() {
  return (
    <section className="border-y border-gold/20 bg-soft-black text-cream-white">
      <div className="max-w-container mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 xl:grid-cols-4">
          {VALUES.map((value, index) => (
            <article
              key={value.title}
              className="grid min-h-[126px] grid-cols-[2.25rem_minmax(0,1fr)] content-center gap-x-3 gap-y-2 border-b border-cream-white/10 px-1 py-6 last:border-b-0 min-[480px]:odd:border-r min-[480px]:odd:pr-5 min-[480px]:even:pl-5 min-[480px]:[&:nth-child(3)]:border-b-0 min-[480px]:[&:nth-child(4)]:border-b-0 xl:border-b-0 xl:border-r xl:px-7 xl:first:pl-1 xl:last:border-r-0 xl:last:pr-1"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <span className="col-span-2 text-[11px] font-medium uppercase tracking-[0.24em] text-gold/80">0{index + 1}</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 text-gold" aria-hidden="true">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" focusable="false"><path d={value.icon} /></svg>
              </span>
              <div className="min-w-0 self-center">
                <h3 className="font-sans text-[15px] font-semibold leading-5 text-cream-white">{value.title}</h3>
                <p className="mt-0.5 text-xs leading-5 text-cream-white/60">{value.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
