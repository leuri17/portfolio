import { experienceList } from '@/data/experience';
import { faqList } from '@/data/faq';
import { caseStudyList } from '@/data/projects';
import { audience, maintenance, processSteps, serviceList, workingLanguages } from '@/data/services';
import { availabilityLine, site } from '@/data/site';
import { andList } from '@/lib/text';

export const dynamic = 'force-static';

const displayName = (type: 'language' | 'region', code: string) =>
  new Intl.DisplayNames(['en'], { type }).of(code) ?? code;
const linkList = (items: Array<[label: string, url: string, note?: string]>) =>
  items.map(([label, url, note]) => `- [${label}](${url})${note ? `: ${note}` : ''}`).join('\n');

export function GET() {
  const current = experienceList.find((item) => item.current);

  const text = [
    `# ${site.alternateName}`,
    `> ${site.jobTitle} in ${site.location} building web applications with ${andList(site.knowsAbout)}. ${availabilityLine}.`,
    `${site.name} is based in ${site.location}, ${displayName('region', site.country)}, and speaks ${andList(
      site.languages.map((code) => displayName('language', code))
    )}.`,
    current && `${current.title} at ${current.company} since ${current.initDate}. ${current.shortDescription}`,
    '## Work',
    linkList(
      caseStudyList.map((project): [string, string, string] => [
        project.name,
        `${site.url}/work/${project.slug}`,
        project.description,
      ])
    ),
    '## Services',
    `Who it is for: ${audience}`,
    `Working languages: ${workingLanguages}`,
    ...serviceList.map(
      (service) => `### ${service.name}\n\n${service.summary} Best for: ${service.bestFor} Scope: ${service.scope}`
    ),
    `### Process\n\n${processSteps.map((step, index) => `${index + 1}. ${step.name}: ${step.description}`).join('\n')}`,
    `${maintenance.name}: ${maintenance.summary}`,
    '## FAQ',
    ...faqList.map((entry) => `### ${entry.question}\n\n${entry.answer}`),
    '## Contact',
    linkList([
      ['Email', `mailto:${site.email}`, site.email],
      ['LinkedIn', site.socials.linkedin],
      ['GitHub', site.socials.github],
    ]),
    '## Site',
    linkList([
      ['Portfolio', site.url, 'projects, experience and tech stack'],
      ['CV', `${site.url}/cv.pdf`, 'PDF'],
    ]),
  ]
    .filter(Boolean)
    .join('\n\n');

  return new Response(`${text}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
