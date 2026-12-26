import type { MetadataRoute } from 'next';

import { caseStudyList } from '@/data/projects';
import { site } from '@/data/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: `${site.url}/`, lastModified },
    ...caseStudyList.map((project) => ({ url: `${site.url}/work/${project.slug}`, lastModified })),
  ];
}
