export default function Badge({ type }) {
  if (!type) return null;
  const labels = { best: 'Best Seller', new: 'New', sale: 'Sale' };
  const colors = { best: 'bg-gold text-deep-black', new: 'bg-success-green text-cream-white', sale: 'bg-alert-red text-cream-white' };
  return <span className={`product-badge ${colors[type] || colors.best}`}>{labels[type] || type}</span>;
}