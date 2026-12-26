#!/usr/bin/env node
/**
 * Builds the generated project covers: the social card a project gets when its screens cannot be
 * shown. The card is drawn from the project's entry in `src/data/projects.ts` and the colour
 * tokens in `src/app/globals.css`, rasterised with `rsvg-convert` and written as WebP to the
 * `src` the cover already declares.
 *
 * Usage: `pnpm covers`
 *
 * Needs `rsvg-convert`, `magick` and network access. The three fonts are fetched from Google
 * Fonts, because the site loads them through `next/font` and keeps no local copies.
 *
 * The screenshot covers are not generated here. Each one is composed once from a real screen, on
 * the same 1600x1000 plate, and written as WebP at quality 90:
 *   inCV             `magick src/assets/projects/incv-screens.png -crop 456x951+955+0 +repage`,
 *                    then that crop inside a device frame (16 px bezel, 48 px outer radius)
 *   leurialonso.dev  a 1600x1000 capture of the top of the site, which is already 16:10
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import type { Project, ProjectCover } from '../src/types/project';

type CardCover = Extract<ProjectCover, { type: 'card' }>;
type CardProject = Project & { cover: CardCover };

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { projectList } = (await import(new URL('../src/data/projects.ts', import.meta.url).href)) as {
  projectList: Project[];
};

const isCard = (project: Project): project is CardProject => project.cover.type === 'card';
const cards = projectList.filter(isCard);

if (cards.length === 0) {
  console.log('No project uses a generated cover.');
  process.exit(0);
}

/* The card is laid out on a 1600x1000 grid and scaled to the size the cover declares. */
const CANVAS = { width: 1600, height: 1000 };
const PAD = 96;
const TILE = 260;
const GAP = 56;
const NAME = { size: 132, baseline: 100 };
const LEDE = { size: 40, leading: 54, gap: 78 };
const STACK = { size: 34, gap: 74 };
const MONOGRAM = { size: 120, baseline: 42 };

const css = readFileSync(join(root, 'src/app/globals.css'), 'utf8');

const token = (name: string) => {
  const match = css.match(new RegExp(`(?:^|\\s)--${name}:\\s*oklch\\(([^)]+)\\)`));
  if (!match) throw new Error(`globals.css has no --${name} token`);
  return oklchToHex(match[1]);
};

/** The tokens the card uses, so a token change in `globals.css` reaches the covers. */
const ink = token('foreground');
const ground = token('background');
const plate = token('plate');
const muted = token('muted-foreground');
const brandText = token('brand-text');

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const cardSvg = ({ name, tech, cover }: CardProject) => {
  const { width, height, monogram, lede } = cover;
  const scale = width / CANVAS.width;
  const blockHeight = NAME.baseline + LEDE.gap + (lede.length - 1) * LEDE.leading + STACK.gap + 12;
  const top = (CANVAS.height - blockHeight) / 2;
  const nameY = top + NAME.baseline;
  const stackY = nameY + LEDE.gap + (lede.length - 1) * LEDE.leading + STACK.gap;
  const textX = PAD + TILE + GAP;
  const tileY = (CANVAS.height - TILE) / 2;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${CANVAS.width} ${CANVAS.height}">
  <g transform="scale(${scale})">
    <rect width="${CANVAS.width}" height="${CANVAS.height}" fill="${plate}" />
    <rect x="${PAD}" y="${tileY}" width="${TILE}" height="${TILE}" fill="${ground}" stroke="${ink}" stroke-opacity="0.28" />
    <text x="${PAD + TILE / 2}" y="${CANVAS.height / 2 + MONOGRAM.baseline}" text-anchor="middle" font-family="Geist" font-weight="700" font-size="${MONOGRAM.size}" fill="${brandText}">${escape(monogram)}</text>
    <text x="${textX}" y="${nameY}" font-family="Instrument Serif" font-size="${NAME.size}" letter-spacing="-2.6" fill="${ink}">${escape(name)}</text>
${lede.map((line, index) => `    <text x="${textX}" y="${nameY + LEDE.gap + index * LEDE.leading}" font-family="Geist" font-size="${LEDE.size}" fill="${muted}">${escape(line)}</text>`).join('\n')}
    <text x="${textX}" y="${stackY}" font-family="Geist Mono" font-weight="500" font-size="${STACK.size}" fill="${brandText}">${escape(tech.join(', '))}</text>
  </g>
</svg>
`;
};

/** OKLCH to sRGB hex, so the card can be written with the values the tokens hold. */
function oklchToHex(value: string) {
  const [lightness, chroma, hue = 0] = value.split(/\s+/).map(Number);
  const a = chroma * Math.cos((hue * Math.PI) / 180);
  const b = chroma * Math.sin((hue * Math.PI) / 180);
  const [l, m, s] = [
    lightness + 0.3963377774 * a + 0.2158037573 * b,
    lightness - 0.1055613458 * a - 0.0638541728 * b,
    lightness - 0.0894841775 * a - 1.291485548 * b,
  ].map((channel) => channel ** 3);
  const channels = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((channel) => {
    const encoded = channel <= 0.0031308 ? 12.92 * channel : 1.055 * channel ** (1 / 2.4) - 0.055;
    return Math.round(Math.min(1, Math.max(0, encoded)) * 255);
  });

  return `#${channels
    .map((channel) => channel.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase()}`;
}

/** rsvg-convert reads fonts through fontconfig, so the fetched files need a config of their own. */
const work = mkdtempSync(join(tmpdir(), 'portfolio-covers-'));
const fonts = join(work, 'fonts');
mkdirSync(fonts);

const fontCss = await (
  await fetch(
    'https://fonts.googleapis.com/css2?family=Geist:wght@400;700&family=Geist+Mono:wght@500&family=Instrument+Serif:wght@400',
    { headers: { 'user-agent': 'Mozilla/4.0' } }
  )
).text();

const fontUrls = [...fontCss.matchAll(/url\((https:\/\/[^)]+)\)/g)].map(([, url]) => url);

await Promise.all(
  fontUrls.map(async (url, index) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Font download failed: ${url}`);
    writeFileSync(join(fonts, `font-${index}.ttf`), Buffer.from(await response.arrayBuffer()));
  })
);

const fontconfig = join(work, 'fonts.conf');
writeFileSync(
  fontconfig,
  `<?xml version="1.0"?>
<!DOCTYPE fontconfig SYSTEM "fonts.dtd">
<fontconfig>
  <dir>${fonts}</dir>
  <dir>/usr/share/fonts</dir>
  <cachedir>${join(work, 'cache')}</cachedir>
</fontconfig>
`
);

const env = { ...process.env, FONTCONFIG_FILE: fontconfig };
const installed = execFileSync('fc-list', [], { env }).toString();

for (const family of ['Geist', 'Geist Mono', 'Instrument Serif']) {
  if (!installed.includes(family)) throw new Error(`fontconfig cannot see ${family}`);
}

try {
  for (const project of cards) {
    const { cover } = project;
    const svg = join(work, `${project.slug}.svg`);
    const png = join(work, `${project.slug}.png`);
    const out = join(root, 'public', cover.src.replace(/^\//, ''));

    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(svg, cardSvg(project));
    execFileSync('rsvg-convert', ['-w', String(cover.width), '-h', String(cover.height), svg, '-o', png], {
      env,
    });
    execFileSync('magick', [png, '-quality', '90', out]);

    console.log(`${project.slug}: ${cover.src}`);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
