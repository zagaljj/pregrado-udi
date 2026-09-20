import { existsSync } from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';

// Dev-only middleware: renders every page through the SAME route table and
// render functions used by the production build (scripts/prerender.mjs), so dev
// and build cannot diverge. Unknown paths render the 404 page with a real 404.
function prerenderDev() {
  return {
    name: 'udi-prerender-dev',
    apply: 'serve',
    configureServer(server) {
      // Registered PRE (not in a returned post-hook) so it runs BEFORE Vite's
      // html / spa-fallback middlewares. Hence the explicit skip guards below.
      server.middlewares.use(async (req, res, next) => {
        const url = (req.url || '/').split('?')[0].replace(/(.)\/$/, '$1').replace(/^\/index\.html$/, '/');
        if (
          url.startsWith('/@') ||
          url.startsWith('/src/') ||
          url.startsWith('/node_modules/') ||
          url.startsWith('/api/') ||
          /\.[a-z0-9]+$/i.test(url)
        ) {
          return next();
        }
        try {
          const { routes, renderDocument } = await server.ssrLoadModule('/src/prerender/entry.js');
          const { DEV_ASSETS } = await server.ssrLoadModule('/src/prerender/assets.js');
          const route = routes.find((r) => r.path === url);
          const html = renderDocument(route ?? { path: url, page: 'notfound' }, { assets: DEV_ASSETS });
          res.statusCode = route ? 200 : 404;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(await server.transformIndexHtml(url, html)); // injects @vite/client
        } catch (e) {
          next(e);
        }
      });

      // Templates and content are not HMR-able: force a full reload on change.
      server.watcher.on('all', (_event, file) => {
        if (/[\\/]src[\\/](prerender|content|data|config)[\\/]/.test(file)) {
          server.ws.send({ type: 'full-reload' });
        }
      });
    },
  };
}

// Preview-only convenience: mimic Vercel `cleanUrls` locally so /carreras/<id>
// resolves to dist/carreras/<id>/index.html. Unknown paths still 404 (no SPA
// fallback, thanks to appType 'mpa'). Vercel remains the authoritative check.
function previewCleanUrls() {
  return {
    name: 'udi-preview-clean-urls',
    apply: 'serve',
    configurePreviewServer(server) {
      const dist = path.resolve(server.config.root, server.config.build.outDir);
      server.middlewares.use((req, _res, next) => {
        const url = (req.url || '/').split('?')[0];
        if (url !== '/' && !url.endsWith('/') && !path.extname(url) && existsSync(path.join(dist, url, 'index.html'))) {
          req.url = url + '/index.html';
        }
        next();
      });
    },
  };
}

export default defineConfig({
  appType: 'mpa',
  plugins: [prerenderDev(), previewCleanUrls()],
});
