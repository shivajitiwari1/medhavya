import type { MetadataRoute } from 'next'
import { blogPosts } from '@/data/blog'
import { servicePages } from '@/data/servicePages'
import { products } from '@/data/products'
import { automationServices } from '@/data/automation'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    '', '/products', '/ai-automation', '/solutions', '/pricing', '/services',
    '/portfolio', '/about', '/directors', '/blog', '/book-demo', '/documentation', '/contact',
    '/faq', '/careers', '/privacy', '/terms', '/refund',
  ]
  return [
    ...staticPaths.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...products.map(({ slug }) => ({ url: `${SITE_URL}/products/${slug}` })),
    ...automationServices.map(({ slug }) => ({ url: `${SITE_URL}/ai-automation/${slug}` })),
    ...servicePages.map(({ slug }) => ({ url: `${SITE_URL}/services/${slug}` })),
    ...blogPosts.map(({ slug, publishedAt }) => ({
      url: `${SITE_URL}/blog/${slug}`,
      lastModified: publishedAt,
    })),
  ]
}
