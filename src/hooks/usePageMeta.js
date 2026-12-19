import { useEffect } from 'react';
import { formatSeoTitle } from '../data/routeMeta';

function updateMetaTag(selector, content) {
  let meta = document.querySelector(`meta[${selector}]`);
  if (!meta) {
    meta = document.createElement('meta');
    const attrMatch = selector.split('=');
    if (attrMatch.length === 2) {
      meta.setAttribute(attrMatch[0], attrMatch[1].replace(/"/g, ''));
    }
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

export const usePageMeta = (metaConfig) => {
  const { title, description, canonical, noindex } = metaConfig || {};

  useEffect(() => {
    const resolvedTitle = title ? formatSeoTitle(title) : '';

    if (resolvedTitle) {
      document.title = resolvedTitle;
      updateMetaTag('property="og:title"', resolvedTitle);
      updateMetaTag('name="twitter:title"', resolvedTitle);
    }
    if (description) {
      updateMetaTag('name="description"', description);
      updateMetaTag('property="og:description"', description);
      updateMetaTag('name="twitter:description"', description);
    }

    updateMetaTag('name="robots"', noindex ? 'noindex, nofollow' : 'index, follow');

    // Dynamic canonical URL update (slashless for all non-root routes)
    const rawPath = window.location.pathname.replace(/\/+$/, '');
    const currentPath = rawPath === '' ? '/' : rawPath;
    const normalizedCanonical = canonical
      ? canonical.replace(/\/+$/, '') || 'https://duneexplorer.com/'
      : null;
    const canonicalUrl =
      normalizedCanonical ||
      (currentPath === '/' ? 'https://duneexplorer.com/' : `https://duneexplorer.com${currentPath}`);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);
    updateMetaTag('property="og:url"', canonicalUrl);
  }, [title, description, canonical, noindex]);
};
