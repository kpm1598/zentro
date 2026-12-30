import { useEffect } from 'react';
import { site } from '../config/site.js';

// Sets a unique page title + meta description (and OG equivalents)
// on route change. Canonical URL is only set once a domain is
// configured in src/config/site.js.
export default function useSeo(title, description, path = '/') {
  useEffect(() => {
    document.title = title;
    const setMeta = (selector, attr, value) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        const [key, val] = selector.match(/\[(.+?)="(.+?)"\]/).slice(1);
        el.setAttribute(key, val);
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (site.domain) {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', `${site.domain.replace(/\/$/, '')}${path}`);
      setMeta('meta[property="og:url"]', 'content', `${site.domain.replace(/\/$/, '')}${path}`);
    } else if (canonical) {
      canonical.remove();
    }
  }, [title, description, path]);
}
