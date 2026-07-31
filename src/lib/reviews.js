const REVIEW_TEMPLATES = [
  { name: 'James K.', rating: 5, date: '2025-12-15', title: 'Excellent quality', text: 'Thoughtful materials, solid construction, and a great fit in my listening room.' },
  { name: 'Sarah M.', rating: 5, date: '2025-11-28', title: 'Highly recommend', text: 'Premium feel, carefully packed, and exactly as described.' },
  { name: 'David R.', rating: 4, date: '2025-11-10', title: 'Great product', text: 'Well made and easy to use. It has made my collection setup much tidier.' },
  { name: 'Emily T.', rating: 5, date: '2025-10-22', title: 'Perfect gift', text: 'Beautifully finished and a genuinely useful accessory for a vinyl collector.' },
];

export function getReviewSummary(product, submittedReviews = []) {
  const baseCount = Math.max(1, Number(product.reviewCount) || 1);
  const baseRating = Number(product.rating) || 5;
  const submittedTotal = submittedReviews.reduce((total, review) => total + Number(review.rating || 0), 0);
  const count = baseCount + submittedReviews.length;
  const rating = Number(((baseRating * baseCount + submittedTotal) / count).toFixed(1));

  return { count, rating, baseCount, baseRating };
}

export function getReviewDistribution(product, submittedReviews = []) {
  const { count, rating } = getReviewSummary(product, submittedReviews);
  const fiveStar = Math.max(0, Math.round(count * Math.min(0.82, Math.max(0.58, (rating - 3.6) / 1.6))));
  const fourStar = Math.max(0, Math.round((count - fiveStar) * 0.72));
  const threeStar = Math.max(0, Math.round((count - fiveStar - fourStar) * 0.55));
  const twoStar = Math.max(0, Math.round((count - fiveStar - fourStar - threeStar) * 0.55));
  const oneStar = Math.max(0, count - fiveStar - fourStar - threeStar - twoStar);

  return [5, 4, 3, 2, 1].map((stars, index) => ({
    stars,
    count: [fiveStar, fourStar, threeStar, twoStar, oneStar][index],
  }));
}

export function getRecentReviews(product, submittedReviews = []) {
  return [...submittedReviews, ...REVIEW_TEMPLATES].slice(0, 4);
}
