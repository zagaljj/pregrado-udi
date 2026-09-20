// The stylesheet sources, in cascade order. index.html keeps the same list so
// `vite build` bundles them into one hashed CSS; keep the two in sync.
export const STYLE_SOURCES = [
  '/src/styles/variables.css',
  '/src/styles/reset.css',
  '/src/styles/main.css',
  '/src/styles/navbar.css',
  '/src/styles/hero.css',
  '/src/styles/careers.css',
  '/src/styles/admissions.css',
  '/src/styles/contact.css',
  '/src/styles/career-detail.css',
  '/src/styles/news.css',
  '/src/styles/whatsapp.css',
  '/src/styles/comparison.css',
  '/src/styles/content-sections.css',
  '/src/styles/udistore.css',
];

// Unbundled source paths, used by the dev server only. The production build
// injects the hashed tags extracted from dist/index.html instead.
export const DEV_ASSETS = {
  styles: STYLE_SOURCES.map((href) => `<link rel="stylesheet" href="${href}">`),
  scripts: ['<script type="module" src="/src/main.js"></script>'],
};
