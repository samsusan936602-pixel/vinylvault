export default function Stars({ rating = 5, size = 'text-sm' }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = '';
  for (let i = 0; i < full; i++) stars += '\u2605';
  if (half) stars += '\u2606';
  for (let i = full + (half ? 1 : 0); i < 5; i++) stars += '\u2606';
  return <span className={`${size} text-gold tracking-wider`} role="img" aria-label={`${rating} out of 5 stars`}>{stars}</span>;
}