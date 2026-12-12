/**
 * Search & sharing: one entry per public page, built from the site's own data.
 * Used twice:
 *  - in the browser, by useDocumentTitle, to set each page's <title>, description
 *    and preview tags as you navigate
 *  - at build time, by scripts/seo-pages.js, to write a ready-made HTML file for
 *    every page, plus sitemap.xml and robots.txt
 * To change a page's Google title or description, edit it here.
 */
import { siteContent } from '@/data/siteContent';
import { formedClients } from '@/data/campaigns';

export const SITE_URL = 'https://thisissynth.com';
export const SITE_NAME = 'SYNTH';
export const DEFAULT_IMAGE = '/og-image.png';
export const HOME_TITLE = 'SYNTH — Creative Studio in Kuwait City | Campaigns, Objects & Spaces';
export const HOME_DESCRIPTION =
  'SYNTH is a transdisciplinary creative practice in Kuwait City: brand strategy, creative direction, campaigns, CGI, product design and interiors, for brands across the Gulf and worldwide.';

/** Pages kept out of Google (drafts and tests) */
const NOINDEX = ['/architecture'];

/** Up to ~158 characters, cut at a word */
function clip(text = '', max = 158) {
  const t = String(text).replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:—–-]+$/, '')}…`;
}

const sub = (id) => siteContent.subBrands?.[id] ?? {};

/** Business details for Google (schema.org), shown on every page */
export function organizationJsonLd() {
  const channels = siteContent.contact?.channels ?? [];
  const instagram = channels.find((c) => c.id === 'instagram')?.href;
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#synth`,
    name: SITE_NAME,
    alternateName: ['synth.', 'thisissynth'],
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/icon-512.png`,
    image: `${SITE_URL}${DEFAULT_IMAGE}`,
    description: HOME_DESCRIPTION,
    email: 'info@thisissynth.com',
    telephone: '+96599980709',
    address: { '@type': 'PostalAddress', addressLocality: 'Kuwait City', addressCountry: 'KW' },
    areaServed: ['Kuwait', 'Saudi Arabia', 'United Arab Emirates', 'Qatar', 'Bahrain', 'Oman', 'Worldwide'],
    knowsAbout: [
      'Brand strategy',
      'Creative direction',
      'Advertising campaigns',
      'CGI',
      'Product design',
      'Furniture design',
      'Interior design',
      'Retail design',
    ],
    sameAs: [instagram ?? 'https://instagram.com/synth.formed'],
  };
}

let cache = null;

/** Every public page: { path, title, description, image, noindex, h1, text, links } */
export function allPages() {
  if (cache) return cache;
  const clients = formedClients();
  const formed = sub('formed');
  const objects = sub('objects');
  const build = sub('build');
  const builds = build.projects ?? [];
  const objectItems = objects.field?.items ?? [];

  const pages = [
    {
      path: '/',
      title: HOME_TITLE,
      description: HOME_DESCRIPTION,
      h1: 'SYNTH — a transdisciplinary creative practice in Kuwait City',
      text: HOME_DESCRIPTION,
      links: [
        { href: '/formed', label: `${formed.name}: ${formed.description ?? ''}` },
        { href: '/objects', label: `${objects.name}: ${objects.description ?? ''}` },
        { href: '/build', label: `${build.name}: ${build.description ?? ''}` },
        ...clients.map((c) => ({ href: `/formed/${c.slug}`, label: `${c.name} — campaigns` })),
      ],
    },
    {
      path: '/formed',
      title: 'synth.formed — Campaigns, CGI & Brand Imagery | SYNTH Kuwait',
      description: clip(`${formed.description} Campaigns by SYNTH for ${clients.slice(0, 6).map((c) => c.name).join(', ')} and more.`),
      h1: 'synth.formed — campaigns, identities and imagery',
      text: formed.description,
      links: clients.map((c) => ({ href: `/formed/${c.slug}`, label: `${c.name} — ${c.campaigns.length} campaign${c.campaigns.length === 1 ? '' : 's'}` })),
    },
    ...clients.flatMap((c) => [
      {
        path: `/formed/${c.slug}`,
        title: `${c.name} — Campaigns by synth.formed | SYNTH Kuwait`,
        description: clip(`${c.name} campaigns by SYNTH: ${c.campaigns.map((k) => k.title).join(', ')}. ${c.description ?? ''}`),
        image: c.cardImage,
        h1: `${c.name} — campaigns by synth.formed`,
        text: c.description,
        links: c.campaigns.map((k) => ({ href: `/formed/${c.slug}/${k.slug}`, label: `${k.title}` })),
      },
      ...c.campaigns.map((k) => ({
        path: `/formed/${c.slug}/${k.slug}`,
        title: `${c.name} ${k.title} — Campaign by synth.formed | SYNTH`,
        description: clip(k.text),
        image: k.cover,
        h1: `${c.name} — ${k.title}`,
        text: k.text,
        links: [{ href: `/formed/${c.slug}`, label: `All ${c.name} campaigns` }],
      })),
    ]),
    {
      path: '/objects',
      title: 'synth.objects — Product, Furniture & Merchandise Design | SYNTH Kuwait',
      description: clip(`${objects.description} Pieces include ${objectItems.slice(0, 5).map((o) => o.name).join(', ')}.`),
      h1: 'synth.objects — products and merchandise pressed with an idea',
      text: objects.description,
      items: objectItems.map((o) => ({ name: o.name, text: o.description })),
    },
    {
      path: '/build',
      title: 'synth.build — Interiors, Retail & Installations | SYNTH Kuwait',
      description: clip(`${build.description} Projects include ${builds.map((b) => b.name).join(', ')}.`),
      h1: 'synth.build — spaces built from research',
      text: build.description,
      links: builds.map((b) => ({ href: `/build/${b.slug}`, label: b.name })),
    },
    ...builds.map((b) => ({
      path: `/build/${b.slug}`,
      title: `${b.name} — synth.build | SYNTH Kuwait`,
      description: clip(b.description),
      image: b.poster ?? b.views?.[0]?.image,
      h1: `${b.name} — synth.build`,
      text: b.description,
      items: [
        ...(b.facts ?? []).map((f) => ({ name: f.label, text: f.value })),
        ...(b.principles ?? []).map((p) => ({ name: p.title, text: p.text })),
      ],
      links: [{ href: '/build', label: 'All synth.build projects' }],
    })),
    {
      path: '/architecture',
      title: 'Architecture — SYNTH',
      description: HOME_DESCRIPTION,
      noindex: true,
    },
  ];

  cache = pages.map((p) => ({ ...p, noindex: p.noindex || NOINDEX.includes(p.path) }));
  return cache;
}

/** The entry for one address, or null (unknown pages fall back to the default) */
export function pageMeta(pathname = '/') {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
  return allPages().find((p) => p.path === path) ?? null;
}

export const absoluteUrl = (href) => (/^https?:/.test(href) ? href : `${SITE_URL}${href}`);
