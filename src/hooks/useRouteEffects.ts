import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { metaFor, notFoundMeta, type Meta } from '@/data/meta';

function setTag(selector: string, create: () => HTMLElement, content: string | null) {
  const found = document.head.querySelector<HTMLElement>(selector);
  if (content === null) return found?.remove();
  const el = found ?? document.head.appendChild(create());
  el.setAttribute('content', content);
}

function named(name: string) {
  return () => {
    const el = document.createElement('meta');
    el.setAttribute('name', name);
    return el;
  };
}

export function applyMeta(meta: Meta) {
  document.title = meta.title;
  setTag('meta[name="description"]', named('description'), meta.description || null);
  setTag('meta[name="robots"]', named('robots'), meta.noindex ? 'noindex' : null);
}

/** Keeps the title and tags in step with the route, and scrolls to the top or to the hash. */
export function useRouteEffects() {
  const { pathname, hash } = useLocation();
  const navigation = useNavigationType();

  useEffect(() => applyMeta(metaFor(pathname)), [pathname]);

  useEffect(() => {
    if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    } else if (navigation !== 'POP') {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, navigation]);
}

/** For pages that only learn on render that their record does not exist. */
export function useNotFoundMeta() {
  useEffect(() => applyMeta(notFoundMeta), []);
}
