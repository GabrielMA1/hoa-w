import { useEffect, useRef } from 'react';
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

/** Keeps the title and tags in step with the route, and moves scroll and focus to the new page. */
export function useRouteEffects() {
  const { pathname, hash, key } = useLocation();
  const navigation = useNavigationType();
  const previous = useRef<{ key: string; pathname: string } | null>(null);

  useEffect(() => applyMeta(metaFor(pathname)), [pathname]);

  useEffect(() => {
    const from = previous.current;
    if (from?.key === key) return;
    previous.current = { key, pathname };
    const moved = from !== null && from.pathname !== pathname;

    // Filters replace the current entry on the same path, so they keep the scroll position.
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    else if (navigation === 'PUSH' || (navigation === 'REPLACE' && moved)) window.scrollTo(0, 0);

    // Without a page load, keyboard and screen reader users would stay on the old link.
    if (moved) document.getElementById('main')?.focus({ preventScroll: true });
  }, [key, pathname, hash, navigation]);
}

/** For pages that only learn on render that their record does not exist. */
export function useNotFoundMeta() {
  useEffect(() => applyMeta(notFoundMeta), []);
}
