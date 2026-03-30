import { useEffect } from 'react';

const SITE_NAME = 'RemiDe Institute';
const SITE_URL = 'https://institute.remide.xyz';

export interface DocumentMetaOptions {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
  noSuffix?: boolean;
  jsonLd?: Record<string, unknown>;
}

export function useDocumentMeta(opts: DocumentMetaOptions): void {
  useEffect(() => {
    const fullTitle = opts.noSuffix ? opts.title : `${opts.title} | ${SITE_NAME}`;
    document.title = fullTitle;

    let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', opts.description);

    if (opts.path) {
      let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', `${SITE_URL}${opts.path}`);
    }

    if (opts.jsonLd) {
      const id = 'portal-jsonld';
      let script = document.getElementById(id) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement('script');
        script.id = id;
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(opts.jsonLd);
    }
  }, [opts.title, opts.description, opts.path, opts.noSuffix, opts.jsonLd]);
}
