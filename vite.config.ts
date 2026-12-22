import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { notFoundMeta, routes, type Meta } from './src/data/meta.ts';

const base = `${process.env.BASE_PATH ?? ''}/`;
const siteUrl = (process.env.SITE_URL || 'https://hallofaccs.com').replace(/\/$/, '').replace(/^http:/, 'https:');

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function head(path: string | null, meta: Meta): string {
  const tags = [`<title>${escape(meta.title)}</title>`, `<meta property="og:title" content="${escape(meta.title)}">`];
  if (meta.description) {
    tags.push(`<meta name="description" content="${escape(meta.description)}">`, `<meta property="og:description" content="${escape(meta.description)}">`);
  }
  if (path !== null) {
    const url = `${siteUrl}${path === '/' ? '/' : `${path}/`}`;
    tags.push(`<link rel="canonical" href="${url}">`, `<meta property="og:url" content="${url}">`);
  }
  tags.push(`<meta property="og:image" content="${siteUrl}/assets/brand/social.jpg">`, '<meta name="twitter:card" content="summary_large_image">');
  if (meta.noindex) tags.push('<meta name="robots" content="noindex">');
  return tags.join('\n    ');
}

/** Writes one HTML file per known route so deep links resolve on a static host, plus 404.html. */
function staticRoutes(): Plugin {
  let outDir = 'dist';
  return {
    name: 'static-routes',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    async closeBundle() {
      const template = await readFile(join(outDir, 'index.html'), 'utf8');
      const page = (path: string | null, meta: Meta) => template.replace(/<title>.*?<\/title>/, () => head(path, meta));
      await Promise.all(
        Object.entries(routes).map(async ([path, meta]) => {
          const dir = join(outDir, path);
          await mkdir(dir, { recursive: true });
          await writeFile(join(dir, 'index.html'), page(path, meta));
        }),
      );
      await writeFile(join(outDir, '404.html'), page(null, notFoundMeta));
    },
  };
}

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), staticRoutes()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
});
