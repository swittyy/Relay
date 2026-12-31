import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import { pages, renderPage, type PageId } from './src/pages/index.ts';

/** Подставляет разметку страниц на этапе сборки: контент есть в HTML и без JavaScript. */
const base = process.env.BASE_PATH ?? './';

const staticPages = (): Plugin => ({
  name: 'relay-static-pages',
  transformIndexHtml: {
    order: 'pre',
    handler(html, ctx) {
      const file = ctx.filename.split(/[\\/]/).pop() ?? 'index.html';
      const page = renderPage(html, file.replace('.html', '') as PageId);
      // 404 открывается по любому адресу, поэтому ссылкам нужен абсолютный путь
      return file === '404.html' ? page.replaceAll('href="./', `href="${base}`) : page;
    },
  },
});

export default defineConfig({
  base,
  plugins: [staticPages()],
  build: {
    assetsInlineLimit: 0,
    rollupOptions: {
      input: Object.fromEntries(
        Object.keys(pages).map((id) => [id, resolve(import.meta.dirname, `${id}.html`)]),
      ),
    },
  },
});
