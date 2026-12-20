import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { metadataEntries, metadataFor } from '@/lib/siteMetadata';

export function RouteMetadata() {
  const { pathname, state } = useLocation();

  useEffect(() => {
    if (!window.location.hash && !state?.studioCaseOpenedHere) window.scrollTo({ top: 0, behavior: 'instant' });
    const metadata = metadataFor(pathname);
    document.title = metadata.title;
    const entries = metadataEntries(metadata);
    for (const [key, value] of Object.entries(entries)) {
      const attribute = key.startsWith('og:') ? 'property' : 'name';
      document.querySelector(`meta[${attribute}="${key}"]`)?.setAttribute('content', value);
    }
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', entries['og:url']);
  }, [pathname, state]);

  return null;
}
