import { defineConfig, type Plugin } from 'vite';
import { renderBody, renderHead, type PageId } from './src/render';

function pageId(filename: string): PageId {
  const path = filename.replaceAll('\\', '/');
  if (path.endsWith('/privacy/index.html')) return 'privacy';
  if (path.endsWith('/terms/index.html')) return 'terms';
  if (path.endsWith('/imprint/index.html')) return 'imprint';
  return 'home';
}

function pages(): Plugin {
  return {
    name: 'blinkbell-pages',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const page = pageId(ctx.filename);
        return html.replace('<!--bb-head-->', renderHead(page)).replace('<!--bb-body-->', renderBody(page));
      },
    },
  };
}

export default defineConfig({
  plugins: [pages()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        privacy: 'privacy/index.html',
        terms: 'terms/index.html',
        imprint: 'imprint/index.html',
      },
    },
  },
});
