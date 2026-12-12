/**
 * Build step (runs after `vite build`): one ready-made HTML file per page, so
 * Google, WhatsApp & co. see the right title, description and text without
 * running any JavaScript. Also writes sitemap.xml and robots.txt.
 *
 * Each dist/<page>/index.html is the normal app, with:
 *  - that page's <title>, description, canonical address and preview tags
 *  - SYNTH's business details for Google (schema.org JSON-LD)
 *  - the page's text and links inside #root. React replaces them as soon as
 *    the app starts, so visitors see the site as usual; the text only fades
 *    in if the app is slow to load or JavaScript is off.
 * Pages and wording come from src/data/seo.js.
 */
import fs from 'node:fs';
import path from 'node:path';

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const SHELL_CSS = `<style>
.seo-shell{max-width:56rem;margin:0 auto;padding:6rem 1.5rem 4rem;font-family:Urbanist,system-ui,sans-serif;color:#0f0f0f;line-height:1.5;opacity:0;animation:seo-shell-in .4s ease 1.5s forwards}
.seo-shell nav,.seo-shell footer{display:flex;flex-wrap:wrap;gap:1rem 1.5rem;font-size:.9rem}
.seo-shell a{color:inherit}
.seo-shell h1{font-weight:300;font-size:clamp(2rem,5vw,3.5rem);line-height:1.05;margin:2.5rem 0 1rem}
.seo-shell ul{padding-left:1.1rem}
.seo-shell footer{margin-top:3rem;color:#6b6b6b}
@keyframes seo-shell-in{to{opacity:1}}
</style>`;

function shell(page) {
  const links = (page.links ?? []).map((l) => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`).join('');
  const items = (page.items ?? [])
    .map((i) => `<li><strong>${esc(i.name)}</strong>${i.text ? ` — ${esc(i.text)}` : ''}</li>`)
    .join('');
  return `<div class="seo-shell">
<nav aria-label="Main"><a href="/"><strong>synth.</strong></a><a href="/formed">Formed</a><a href="/objects">Objects</a><a href="/build">Build</a></nav>
<main>
<h1>${esc(page.h1 ?? page.title)}</h1>
${page.text ? `<p>${esc(page.text)}</p>` : ''}
${items ? `<ul>${items}</ul>` : ''}
${links ? `<ul>${links}</ul>` : ''}
</main>
<footer><span>SYNTH — Kuwait City, Kuwait. Working worldwide.</span><a href="mailto:info@thisissynth.com">info@thisissynth.com</a><a href="https://wa.me/96599980709">WhatsApp +965 9998 0709</a><a href="https://instagram.com/synth.formed">Instagram @synth.formed</a></footer>
</div>`;
}

/** Sets content="" on the first tag matching `attr="key"` (adds the tag if missing) */
function setTag(html, attr, key, value) {
  const re = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`);
  if (re.test(html)) return html.replace(re, `$1${esc(value)}$2`);
  return html.replace('</head>', `    <meta ${attr}="${key}" content="${esc(value)}" />\n  </head>`);
}

function renderPage(template, page, seo) {
  const url = seo.absoluteUrl(page.path);
  const image = seo.absoluteUrl(page.image ?? seo.DEFAULT_IMAGE);
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`);
  html = setTag(html, 'name', 'description', page.description);
  html = setTag(html, 'property', 'og:url', url);
  html = setTag(html, 'property', 'og:title', page.title);
  html = setTag(html, 'property', 'og:description', page.description);
  html = setTag(html, 'property', 'og:image', image);
  html = setTag(html, 'name', 'twitter:image', image);
  html = setTag(html, 'name', 'robots', page.noindex ? 'noindex, follow' : 'index, follow');
  const head = [
    `<link rel="canonical" href="${esc(url)}" />`,
    `<script type="application/ld+json">${JSON.stringify(seo.organizationJsonLd()).replace(/</g, '\\u003c')}</script>`,
    page.noindex ? '' : SHELL_CSS,
  ].filter(Boolean).join('\n    ');
  html = html.replace('</head>', `    ${head}\n  </head>`);
  if (!page.noindex) html = html.replace('<div id="root"></div>', `<div id="root">${shell(page)}</div>`);
  return html;
}

export function seoPages() {
  let config;
  return {
    name: 'synth-seo-pages',
    apply: 'build',
    configResolved(resolved) {
      config = resolved;
    },
    async closeBundle() {
      const { createServer } = await import('vite');
      // load src/data/seo.js (and the data it reads) the same way the app does
      const server = await createServer({
        configFile: false,
        root: config.root,
        logLevel: 'error',
        resolve: { alias: config.resolve.alias },
        server: { middlewareMode: true, hmr: false, watch: null },
        appType: 'custom',
        optimizeDeps: { noDiscovery: true, include: [] },
      });
      try {
        const seo = await server.ssrLoadModule('/src/data/seo.js');
        const outDir = path.resolve(config.root, config.build.outDir);
        const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
        const pages = seo.allPages();

        for (const page of pages) {
          const file = page.path === '/' ? path.join(outDir, 'index.html') : path.join(outDir, page.path, 'index.html');
          fs.mkdirSync(path.dirname(file), { recursive: true });
          fs.writeFileSync(file, renderPage(template, page, seo));
        }

        const today = new Date().toISOString().slice(0, 10);
        const urls = pages
          .filter((p) => !p.noindex)
          .map((p) => `  <url><loc>${esc(seo.absoluteUrl(p.path === '/' ? '/' : p.path))}</loc><lastmod>${today}</lastmod></url>`)
          .join('\n');
        fs.writeFileSync(
          path.join(outDir, 'sitemap.xml'),
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        );
        fs.writeFileSync(
          path.join(outDir, 'robots.txt'),
          `User-agent: *\nAllow: /\n\nSitemap: ${seo.SITE_URL}/sitemap.xml\n`,
        );
        config.logger.info(`synth-seo-pages: ${pages.length} pages, sitemap.xml and robots.txt written`);
      } finally {
        await server.close();
      }
    },
  };
}
