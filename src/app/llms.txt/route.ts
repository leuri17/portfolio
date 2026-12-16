import { experienceList } from '@/data/experience';
import { availabilityLine, site } from '@/data/site';

export const dynamic = 'force-static';

const displayName = (type: 'language' | 'region', code: string) =>
  new Intl.DisplayNames(['en'], { type }).of(code) ?? code;
const andList = (items: string[]) => items.join(', ').replace(/, ([^,]+)$/, ' and $1');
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
