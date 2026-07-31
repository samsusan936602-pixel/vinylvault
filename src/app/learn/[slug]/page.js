import { LEARN_ARTICLES } from '@/lib/constants';
import Link from '@/components/ui/StaticLink';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return LEARN_ARTICLES.map(a => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = LEARN_ARTICLES.find(a => a.slug === slug);
  return {
    title: article ? `${article.title} — VinylVault` : 'Article — VinylVault',
    description: article ? article.excerpt : 'VinylVault editorial article.',
    alternates: { canonical: `/learn/${slug}/` },
    openGraph: {
      title: article ? `${article.title} — VinylVault` : 'Article — VinylVault',
      description: article ? article.excerpt : 'VinylVault editorial article.',
      images: [{ url: '/images/og/vinylvault-og.svg', width: 1200, height: 630, alt: article ? article.title : 'VinylVault article' }],
      type: 'article',
    },
  };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = LEARN_ARTICLES.find(a => a.slug === slug);
  if (!article) notFound();

  return (
    <div className="pt-[120px] pb-20">
      <div className="max-w-[760px] mx-auto px-6">
        <div className="text-xs text-coffee mb-6"><Link href="/" className="hover:text-gold">Home</Link> <span>/</span> <Link href="/learn" className="hover:text-gold">Learn</Link> <span>/</span> {article.title}</div>
        <h1 className="text-4xl mb-4">{article.title}</h1>
        <div className="flex items-center gap-3 text-sm text-coffee mb-8">
          <span>VinylVault Editorial Team</span><span>·</span><span>{article.date}</span><span>·</span><span>{article.readTime} read</span>
        </div>
        <div className="w-full aspect-[21/9] rounded-2xl overflow-hidden mb-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/products/VV-021-1.webp" alt={article.title} width={1200} height={514} className="w-full h-full object-cover" />
        </div>
        <div className="text-lg text-coffee leading-relaxed space-y-5">
          <p>Cleaning your vinyl records is the single most important thing you can do to preserve sound quality and extend the life of your collection. Dust, oils, and static buildup are the enemies of good vinyl playback — and they&apos;re preventable.</p>
          <h2 className="text-2xl text-walnut mt-10 mb-4">Why Clean Your Records?</h2>
          <p>Every time you play a record, the stylus drags through the groove at microscopic precision. Dust particles in the groove are pushed deeper by the needle, causing pops, clicks, and surface noise. Regular cleaning removes dust, fingerprints, and static.</p>
          <h2 className="text-2xl text-walnut mt-10 mb-4">What You&apos;ll Need</h2>
          <ul className="list-disc pl-6 space-y-2 text-coffee">
            <li><strong>Carbon fiber anti-static brush</strong> — for dry cleaning before each play</li>
            <li><strong>Microfiber cloth</strong> — for wiping down sleeves and covers</li>
            <li><strong>Stylus brush</strong> — for cleaning the needle itself</li>
            <li><strong>Cleaning solution</strong> — for deeper periodic cleaning</li>
            <li><strong>Inner sleeves</strong> — anti-static rice paper sleeves for long-term storage</li>
          </ul>
          <h2 className="text-2xl text-walnut mt-10 mb-4">The Daily Routine</h2>
          <p>Before every play, use a carbon fiber brush to remove surface dust. Hold the brush lightly and let the record spin beneath it. This 10-second routine can dramatically reduce surface noise.</p>
          <h2 className="text-2xl text-walnut mt-10 mb-4">Storage: The Final Step</h2>
          <p>Cleaning is only half the battle. Store records vertically in anti-static inner sleeves in a cool, dry place. Browse our <Link href="/category/storage" className="text-gold underline">storage collection</Link> for options.</p>
        </div>
      </div>
    </div>
  );
}
