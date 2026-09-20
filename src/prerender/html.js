// Document shell + escaping helpers. Pure string functions: no DOM access, so
// this module is safe in Node / Vite SSR.
import { esc } from '../utils/escape.js';

export { esc };

// JSON-LD is NOT esc()'d: it is JSON inside <script type="application/ld+json">.
// Only the sequences that could break out of the script element (or the JS
// line terminators) are escaped.
export const jsonld = (obj) =>
  JSON.stringify(obj)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');

// Legacy hash redirect. First executable thing in <head>. It acts ONLY on the
// home path so a fragment on another page can never bounce the visitor. Each
// branch goes live in the slice that creates its target route (careers, eventos, institucional).
const LEGACY_REDIRECT = `<script>(function(p,h,l){if(p!=='/'&&p!=='/index.html')return;
var m=/^#carrera\\/([A-Za-z0-9_-]+)$/.exec(h);
if(m){location.replace('/carreras/'+m[1]+l);return;}
if(h==='#eventos'){location.replace('/eventos'+l);return;}
if(h==='#institucional'){location.replace('/institucional'+l);return;}
if(h==='#becas'){location.replace('/institucional'+l+'#becas');return;}
})(location.pathname,location.hash,location.search);</script>`;

const JS_GATE = `<script>document.documentElement.className=document.documentElement.className.replace(/\\bno-js\\b/,'js')</script>`;
const NOSCRIPT_REVEAL = `<noscript><style>.reveal-on-scroll{opacity:1!important;transform:none!important}</style></noscript>`;

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">`;

/**
 * @param {object} p
 * @param {string} p.head        pre-rendered head fragment (title/meta/canonical/JSON-LD)
 * @param {object} p.ctx         page context ({ page, ... })
 * @param {string} p.main        markup inside <main id="app">
 * @param {string} [p.afterMain] markup between <main> and the footer (home only)
 * @param {string} p.navbar      rendered navbar markup
 * @param {string} p.footer      rendered footer markup
 * @param {string} p.whatsapp    rendered WhatsApp button markup
 * @param {{styles:string[],scripts:string[]}} p.assets injected, never hard-coded
 * @param {string} [p.careerId]
 */
export function shell({ lang = 'es', head, ctx, main, afterMain = '', navbar, footer, whatsapp, assets, careerId = '' }) {
  return `<!doctype html>
<html lang="${lang}" class="no-js">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
${LEGACY_REDIRECT}
${JS_GATE}
${NOSCRIPT_REVEAL}
${FONTS}
${assets.styles.join('\n')}
${head}
</head>
<body data-page="${esc(ctx.page)}"${careerId ? ` data-career="${esc(careerId)}"` : ''}>
<a href="#app" class="skip-link">Saltar al contenido</a>
<div id="navbar">${navbar}</div>
<main id="app" tabindex="-1">${main}</main>
${afterMain}
<div id="footer">${footer}</div>
${whatsapp}
${assets.scripts.join('\n')}
</body>
</html>
`;
}
