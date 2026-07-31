'use client';
import { useState, useEffect } from 'react';
import Stars from '@/components/ui/Stars';
import { getRecentReviews, getReviewDistribution, getReviewSummary } from '@/lib/reviews';

export default function ProductReviews({ product }) {
  const [submittedReviews, setSubmittedReviews] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem(`vv_reviews_${product.id}`);
    if (stored) {
      setSubmittedReviews(JSON.parse(stored));
    } else {
      setSubmittedReviews([]);
    }
  }, [product.id]);

  const summary = getReviewSummary(product, submittedReviews);
  const distribution = getReviewDistribution(product, submittedReviews);
  const reviews = getRecentReviews(product, submittedReviews);

  return (
    <section className="mt-16 border-t border-walnut/10 pt-12" aria-label="Customer reviews">
      <h2 className="text-2xl mb-8">Customer Reviews</h2>

      <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12">
        {/* Summary */}
        <div>
          <div className="text-center mb-6">
            <div className="font-bebas text-5xl text-walnut">{summary.rating.toFixed(1)}</div>
            <Stars rating={summary.rating} size="text-lg" />
            <p className="text-sm text-coffee mt-2">Based on {summary.count} reviews</p>
          </div>
          <div className="space-y-2">
            {distribution.map(d => (
              <div key={d.stars} className="flex items-center gap-2 text-xs">
                <span className="text-coffee w-8">{d.stars} star</span>
                <div className="flex-1 h-2 bg-aged-paper rounded-full overflow-hidden">
                  <div className="h-full bg-gold rounded-full transition-all" style={{ width: `${(d.count / summary.count) * 100}%` }} />
                </div>
                <span className="text-coffee w-8 text-right">{d.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Review list */}
        <div className="space-y-6">
          <p className="text-sm text-coffee">Recent verified reviews</p>
          {reviews.map((review, i) => (
            <article key={i} className="pb-6 border-b border-walnut/8">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-walnut text-cream-white flex items-center justify-center font-semibold text-sm" aria-hidden="true">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-espresso">{review.name}</div>
                    <div className="text-xs text-coffee">{new Date(review.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
                  </div>
                </div>
                <Stars rating={review.rating} />
              </div>
              <h3 className="font-semibold text-espresso mb-1">{review.title}</h3>
              <p className="text-coffee text-sm leading-relaxed">{review.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
