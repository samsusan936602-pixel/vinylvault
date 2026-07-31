import Link from '@/components/ui/StaticLink';
import { LEARN_ARTICLES } from '@/lib/constants';

export const metadata = { title: 'Learn Center — VinylVault', description: 'Vinyl care guides, storage tips, and setup ideas.', alternates: { canonical: '/learn/' }, openGraph: { images: ['/images/og/vinylvault-og.svg'] } };

const ARTICLE_IMGS = [
  '/images/products/VV-021-1.webp',
  '/images/products/VV-041-1.webp',
  '/images/products/VV-081-1.webp',
  '/images/products/VV-001-1.webp',
  '/images/products/VV-091-1.webp',
  '/images/products/VV-061-1.webp',
  '/images/products/VV-041-2.webp',
  '/images/products/VV-081-2.webp',
  '/images/products/VV-031-1.webp',
];

export default function LearnPage() {
  return (
    <>
      <section className="bg-deep-black text-center py-[140px]">
        <h1 className="text-cream-white text-4xl mb-3">Learn Center</h1>
        <p className="text-cream/70">Vinyl care guides, storage tips, and setup ideas</p>
      </section>
      {['Vinyl Care Guide','Storage Tips','Setup Ideas'].map((section, si) => {
        const articles = LEARN_ARTICLES.filter((_, i) => Math.floor(i / 3) === si);
        return (
          <section key={section} className={`py-20 ${si % 2 === 1 ? 'bg-aged-paper' : ''}`}>
            <div className="max-w-container mx-auto px-6">
              <div className="text-center mb-12"><span className="section-eyebrow">{section}</span><h2 className="text-3xl">{si === 0 ? 'Essential Care Tips' : si === 1 ? 'Smart Storage Solutions' : 'Turntable & Room Setup'}</h2></div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {articles.map((article, i) => {
                  const imgIdx = si * 3 + i;
                  return (
                    <Link key={article.slug} href={`/learn/${article.slug}`} className="bg-cream-white rounded-lg overflow-hidden transition-all hover:-translate-y-1 hover:shadow-md border border-walnut/6 group">
                      <div className="aspect-[16/10] overflow-hidden bg-aged-paper">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={ARTICLE_IMGS[imgIdx] || ARTICLE_IMGS[0]} alt={article.title} width={600} height={375} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      </div>
                      <div className="p-6">
                        <div className="text-[11px] font-bold uppercase tracking-widest text-gold mb-2">{article.category}</div>
                        <h4 className="text-lg mb-2 leading-tight">{article.title}</h4>
                        <p className="text-sm text-coffee mb-3">{article.excerpt}</p>
                        <div className="text-xs text-brass">{article.readTime} read · {article.date}</div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
