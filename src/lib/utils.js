/**
 * Pure utility functions — safe for both server and client components.
 * No Node.js 'fs' imports here.
 */

const CAT_NAMES = {
  storage: 'Record Storage',
  cleaning: 'Cleaning & Care',
  display: 'Display',
  turntable: 'Turntable',
  'listening-room': 'Listening Room',
  gifts: 'Gifts',
};

export function formatCategory(cat) {
  return CAT_NAMES[cat] || cat;
}

export function sortBy(products, sort) {
  switch (sort) {
    case 'price-low': return [...products].sort((a, b) => a.price - b.price);
    case 'price-high': return [...products].sort((a, b) => b.price - a.price);
    case 'rating': return [...products].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    case 'name': return [...products].sort((a, b) => a.name.localeCompare(b.name));
    default: return products;
  }
}

export function filterByPrice(products, min, max) {
  return products.filter(p => p.price >= min && p.price <= max);
}

export function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = '';
  for (let i = 0; i < full; i++) stars += '\u2605';
  if (half) stars += '\u2606';
  for (let i = full + (half ? 1 : 0); i < 5; i++) stars += '\u2606';
  return stars;
}
