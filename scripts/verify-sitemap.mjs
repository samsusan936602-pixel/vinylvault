import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDir, '..');
const baseUrl = 'https://vinylvault.com';
const products = JSON.parse(
  fs.readFileSync(path.join(root, 'public', 'data', 'products.json'), 'utf8'),
);

const categories = [...new Set(products.map(({ category }) => category))].sort();
const policyRoot = path.join(root, 'src', 'app', 'policies');
const policySlugs = fs
  .readdirSync(policyRoot, { withFileTypes: true })
  .filter(
    (entry) =>
      entry.isDirectory() &&
      fs.existsSync(path.join(policyRoot, entry.name, 'page.js')),
  )
  .map(({ name }) => name)
  .sort();
const articleSlugs = [
  'vinyl-cleaning-guide',
  'stylus-care',
  'anti-static-care',
  'store-vinyl-records',
  'organize-collection',
  'shelf-building',
  'turntable-setup',
  'cable-management',
  'listening-room',
];

const expectedPaths = [
  '/',
  '/shop/',
  '/about/',
  '/learn/',
  ...categories.map((slug) => `/category/${slug}/`),
  ...policySlugs.map((slug) => `/policies/${slug}/`),
  ...articleSlugs.map((slug) => `/learn/${slug}/`),
  ...products.map(({ id }) => `/product/${id}/`),
];
const expectedUrls = new Set(expectedPaths.map((urlPath) => `${baseUrl}${urlPath}`));
const sitemapPath = path.join(root, 'out', 'sitemap.xml');

if (!fs.existsSync(sitemapPath)) {
  console.error(`SITEMAP FAIL: generated file not found: ${sitemapPath}`);
  process.exit(1);
}

const xml = fs.readFileSync(sitemapPath, 'utf8');
const actualUrls = [
  ...xml.matchAll(/<loc>([^<]+)<\/loc>/g),
].map((match) => match[1].replaceAll('&amp;', '&'));
const actualSet = new Set(actualUrls);
const missing = [...expectedUrls].filter((url) => !actualSet.has(url));
const unexpected = [...actualSet].filter((url) => !expectedUrls.has(url));
const productUrls = actualUrls.filter((url) => url.includes('/product/'));
const excludedPaths = ['/cart/', '/checkout/', '/login/', '/register/', '/account/'];
const excludedUrls = excludedPaths
  .map((urlPath) => `${baseUrl}${urlPath}`)
  .filter((url) => actualSet.has(url));
const problems = [];

if (expectedUrls.size !== 126) {
  problems.push(`expected-set construction produced ${expectedUrls.size}, not 126`);
}
if (actualUrls.length !== actualSet.size) {
  problems.push('generated sitemap contains duplicate URLs');
}
if (actualSet.size !== 126) {
  problems.push(`generated sitemap contains ${actualSet.size} URLs, not 126`);
}
if (productUrls.length !== 95) {
  problems.push(`generated sitemap contains ${productUrls.length} product URLs, not 95`);
}
if (actualUrls.some((url) => url.includes('.html'))) {
  problems.push('generated sitemap contains legacy .html URLs');
}
if (excludedUrls.length > 0) {
  problems.push(`generated sitemap contains excluded URLs: ${excludedUrls.join(', ')}`);
}
if (missing.length > 0) {
  problems.push(`missing ${missing.length} expected URLs: ${missing.slice(0, 5).join(', ')}`);
}
if (unexpected.length > 0) {
  problems.push(
    `contains ${unexpected.length} unexpected URLs: ${unexpected.slice(0, 5).join(', ')}`,
  );
}

if (problems.length > 0) {
  console.error('SITEMAP FAIL');
  for (const problem of problems) {
    console.error(`- ${problem}`);
  }
  process.exit(1);
}

console.log(`SITEMAP PASS: ${actualSet.size} URLs (${productUrls.length} products)`);
