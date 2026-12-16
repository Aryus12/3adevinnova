import { MetadataRoute } from 'next';
import { db } from '@/lib/db';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://3adev-theta.vercel.app';

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/realisations`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/actualites`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/carrières`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ];

  // Dynamic pages from database
  let dynamicPages: MetadataRoute.Sitemap = [];

  try {
    // Projects (realisations)
    const projects = await db.query(
      'SELECT slug, updated_at FROM projects WHERE is_published = true'
    );
    dynamicPages.push(
      ...projects.rows.map((project: any) => ({
        url: `${baseUrl}/realisations/${project.slug}`,
        lastModified: project.updated_at || new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
      }))
    );

    // News (actualites)
    const news = await db.query(
      'SELECT slug, updated_at FROM news WHERE is_published = true'
    );
    dynamicPages.push(
      ...news.rows.map((item: any) => ({
        url: `${baseUrl}/actualites/${item.slug}`,
        lastModified: item.updated_at || new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      }))
    );

    // Careers (carrières)
    const careers = await db.query(
      'SELECT slug, updated_at FROM careers WHERE is_published = true'
    );
    dynamicPages.push(
      ...careers.rows.map((career: any) => ({
        url: `${baseUrl}/carrières/${career.slug}`,
        lastModified: career.updated_at || new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.6,
      }))
    );
  } catch (error) {
    console.error('Error fetching dynamic sitemap data:', error);
  }

  return [...staticPages, ...dynamicPages];
}
