import { getAllProducts } from '@/lib/products';
import {
  COMPANY,
  CATEGORIES,
  LEARN_ARTICLES,
  POLICY_PAGES,
} from '@/lib/constants';

export const dynamic = 'force-static';

const url = (path) => `${COMPANY.website}${path}`;

export default function sitemap() {
  const products = getAllProducts();

  return [
    { url: url('/'), changeFrequency: 'weekly', priority: 1 },
    { url: url('/shop/'), changeFrequency: 'daily', priority: 0.9 },
    { url: url('/about/'), changeFrequency: 'monthly', priority: 0.6 },
    { url: url('/learn/'), changeFrequency: 'weekly', priority: 0.7 },
    ...CATEGORIES.map(({ slug }) => ({
      url: url(`/category/${slug}/`),
      changeFrequency: 'weekly',
      priority: 0.8,
    })),
    ...POLICY_PAGES.map(({ slug }) => ({
      url: url(`/policies/${slug}/`),
      changeFrequency: 'monthly',
      priority: slug === 'contact' || slug === 'faq' ? 0.5 : 0.3,
    })),
    ...LEARN_ARTICLES.map(({ slug }) => ({
      url: url(`/learn/${slug}/`),
      changeFrequency: 'monthly',
      priority: 0.6,
    })),
    ...products.map(({ id }) => ({
      url: url(`/product/${id}/`),
      changeFrequency: 'weekly',
      priority: 0.8,
    })),
  ];
}
