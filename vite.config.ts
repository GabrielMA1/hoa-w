import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { notFoundMeta, routes, type Meta } from './src/data/meta.ts';
import { gameImageFile, gameImageWidths } from './src/data/site.ts';

const base = `${process.env.BASE_PATH ?? ''}/`;
const siteUrl = (process.env.SITE_URL || 'https://hallofaccs.com').replace(/\/$/, '').replace(/^http:/, 'https:');

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const pageUrl = (path: string) => `${siteUrl}${path === '/' ? '/' : `${path}/`}`;

function head(path: string | null, meta: Meta): string[] {
  const tags = [`<title>${escape(meta.title)}</title>`, `<meta property="og:title" content="${escape(meta.title)}">`];
  if (meta.description) {
    tags.push(`<meta name="description" content="${escape(meta.description)}">`, `<meta property="og:description" content="${escape(meta.description)}">`);
  }
  if (path !== null) {
    tags.push(`<link rel="canonical" href="${pageUrl(path)}">`, `<meta property="og:url" content="${pageUrl(path)}">`);
  }
  tags.push(`<meta property="og:image" content="${siteUrl}/assets/brand/social.jpg">`, '<meta name="twitter:card" content="summary_large_image">');
  if (meta.noindex) tags.push('<meta name="robots" content="noindex">');
  return tags;
}

/** Pages people land on from a link. Their code is requested with the HTML instead of after the main script. */
const landingPages: [RegExp, string][] = [
  [/^\/browse$/, 'BrowsePage'],
  [/^\/games$/, 'GamesPage'],
  [/^\/games\//, 'GamePage'],
  [/^\/product\//, 'ProductPage'],
];

interface BuildFiles {
  font?: string;
  /** Page component name to its script and the scripts it shares with other pages. */
  pages: Map<string, string[]>;
}

function preloads(path: string, meta: Meta, files: BuildFiles): string[] {
  const tags: string[] = [];
  const image = (href: string, rest = '') => tags.push(`<link rel="preload" as="image" href="${base}${href}" fetchpriority="high"${rest}>`);

  if (files.font) tags.push(`<link rel="preload" as="font" type="font/woff2" href="${base}${files.font}" crossorigin>`);
  if (path === '/') {
    image('assets/brand/hall-wide.webp', ' media="(width >= 64rem)"');
    image('assets/brand/hall.webp', ' media="(width < 64rem)"');
  }
  if (meta.image?.startsWith('assets/games/')) {
    const src = meta.image;
    const set = gameImageWidths.map((w) => `${base}${gameImageFile(src, w)} ${w}w`).join(', ');
    image(src, ` imagesrcset="${set}" imagesizes="(width >= 48rem) 100vw, 850px"`);
  } else if (meta.image) {
    image(meta.image);
  }

  const page = landingPages.find(([pattern]) => pattern.test(path))?.[1];
  const scripts = (page && files.pages.get(page)) || [];
  return [...tags, ...scripts.map((file) => `<link rel="modulepreload" crossorigin href="${base}${file}">`)];
}

/** Writes one HTML file per known route so deep links resolve on a static host, plus 404.html, robots.txt and sitemap.xml. */
function staticRoutes(): Plugin {
  let outDir = 'dist';
  const files: BuildFiles = { pages: new Map() };
  return {
    name: 'static-routes',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    writeBundle(_, bundle) {
      for (const item of Object.values(bundle)) {
        if (item.type === 'asset') {
          if (/geist-latin-wght-normal.*\.woff2$/.test(item.fileName)) files.font = item.fileName;
          continue;
        }
        const name = item.facadeModuleId?.match(/src\/pages\/(\w+)\.tsx$/)?.[1];
        if (!name || item.isEntry) continue;
        const shared = item.imports.filter((file) => {
          const chunk = bundle[file];
          return chunk?.type === 'chunk' && !chunk.isEntry;
        });
        files.pages.set(name, [item.fileName, ...shared]);
      }
    },
    async closeBundle() {
      const template = await readFile(join(outDir, 'index.html'), 'utf8');
      const page = (tags: string[]) => template.replace(/<title>.*?<\/title>/, () => tags.join('\n    '));
      await Promise.all(
        Object.entries(routes).map(async ([path, meta]) => {
          const dir = join(outDir, path);
          await mkdir(dir, { recursive: true });
          await writeFile(join(dir, 'index.html'), page([...head(path, meta), ...preloads(path, meta, files)]));
        }),
      );
      await writeFile(join(outDir, '404.html'), page(head(null, notFoundMeta)));

      const listed = Object.keys(routes).filter((path) => !routes[path]?.noindex);
      const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...listed.map((path) => `  <url><loc>${pageUrl(path)}</loc></url>`),
        '</urlset>',
      ];
      await writeFile(join(outDir, 'sitemap.xml'), `${sitemap.join('\n')}\n`);
      await writeFile(join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
    },
  };
}

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), staticRoutes()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
});
