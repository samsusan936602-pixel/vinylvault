/**
 * Product data layer — reads from public/data/products.json
 */
import fs from 'fs';
import path from 'path';

const PRODUCTS_PATH = path.join(process.cwd(), 'public', 'data', 'products.json');

export function getAllProducts() {
  const raw = fs.readFileSync(PRODUCTS_PATH, 'utf-8');
  return JSON.parse(raw);
}

export function getProductById(id) {
  const products = getAllProducts();
  return products.find(p => p.id === id || p.sku === id);
}

export function getProductsByCategory(category) {
  return getAllProducts().filter(p => p.category === category);
}

export function searchProducts(query) {
  const q = query.toLowerCase();
  return getAllProducts().filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q)
  );
}

export function getBestSellers(limit = 5) {
  return getAllProducts().filter(p => p.badge === 'best').slice(0, limit);
}

export function getNewArrivals(limit = 8) {
  return getAllProducts().filter(p => p.badge === 'new').slice(0, limit);
}

export function getOnSale(limit = 8) {
  return getAllProducts().filter(p => p.comparePrice && p.comparePrice > p.price).slice(0, limit);
}

// Re-export from utils for backward compatibility (server-side only)
export { sortBy, filterByPrice } from './utils';

export function getRelatedProducts(product, limit = 4) {
  return getAllProducts()
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
}

export function getAllProductIds() {
  return getAllProducts().map(p => ({ id: p.id }));
}

export function getAllCategorySlugs() {
  return [
    'storage', 'cleaning', 'display', 'turntable', 'listening-room', 'gifts'
  ];
}