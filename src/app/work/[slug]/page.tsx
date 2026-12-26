import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { caseStudyList } from '@/data/projects';
import { site } from '@/data/site';
import { personId } from '@/lib/structured-data';
import CaseStudy from '@/sections/caseStudy/CaseStudy';

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudyList.map(({ slug }) => ({ slug }));
}

type CaseStudyPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = caseStudyList.find((entry) => entry.slug === slug);

  if (!project) return {};

  const { cover } = project;

  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      type: 'website',
      url: `/work/${slug}`,
      siteName: 'Leuri Alonso',
      title: project.name,
      description: project.description,
      images: [{ url: cover.src, width: cover.width, height: cover.height, alt: cover.alt || undefined }],
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = caseStudyList.find((entry) => entry.slug === slug);

  if (!project) notFound();

  const { cover } = project;
  const installUrl = project.links.appStore ?? project.links.playStore;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${site.url}/work/${slug}#software`,
    name: project.name,
    description: project.description,
    url: `${site.url}/work/${slug}`,
    image: `${site.url}${cover.src}`,
    author: { '@id': personId },
    keywords: project.tech.join(', '),
    ...(project.operatingSystem ? { operatingSystem: project.operatingSystem } : {}),
    ...(installUrl ? { installUrl } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CaseStudy project={project} />
    </>
  );
}
