import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { DEFAULT_IMAGE, HOME_DESCRIPTION, HOME_TITLE, SITE_NAME, absoluteUrl, pageMeta } from '@/data/seo';

/** Finds or makes one <meta>/<link> in <head> and sets an attribute on it */
function headTag(selector, create, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(create.tag);
    Object.entries(create.attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

const meta = (name, content) => headTag(`meta[name="${name}"]`, { tag: 'meta', attrs: { name } }, 'content', content);
const prop = (property, content) => headTag(`meta[property="${property}"]`, { tag: 'meta', attrs: { property } }, 'content', content);

/**
 * Sets <title>, description and preview tags for the current page.
 * Titles and descriptions come from src/data/seo.js; the title passed in is
 * only used for pages that aren't listed there. Pass null for the default.
 */
export function useDocumentTitle(title) {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = pageMeta(pathname);
    const fullTitle = page?.title ?? (title ? `${title} — ${SITE_NAME}` : HOME_TITLE);
    const description = page?.description ?? HOME_DESCRIPTION;
    const url = absoluteUrl(page?.path ?? pathname);
    const image = absoluteUrl(page?.image ?? DEFAULT_IMAGE);

    document.title = fullTitle;
    meta('description', description);
    meta('robots', page && !page.noindex ? 'index, follow' : 'noindex, follow');
    headTag('link[rel="canonical"]', { tag: 'link', attrs: { rel: 'canonical' } }, 'href', url);
    prop('og:url', url);
    prop('og:title', fullTitle);
    prop('og:description', description);
    prop('og:image', image);
    meta('twitter:image', image);
  }, [title, pathname]);
}
