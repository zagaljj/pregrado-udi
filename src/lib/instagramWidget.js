import { INSTAGRAM_WIDGET } from '../config/social.js';

// Lazy loader for the third-party Instagram feed widget. Provider details are
// confined to src/config/social.js; this module only injects the configured
// script + container and reports whether real content showed up.

const ROOT_MARGIN = '200px';
const IDLE_FALLBACK_MS = 2000;
const EMPTY_TIMEOUT_MS = 4000;
const SCRIPT_ATTR = 'data-instagram-widget';

export function isInstagramWidgetConfigured() {
  const { scriptUrl, embedClass, embedId } = INSTAGRAM_WIDGET;
  // The provider script is third-party code: only https URLs are accepted.
  return Boolean(
    scriptUrl && embedClass && embedId && /^https:\/\//i.test(scriptUrl),
  );
}

function isRendered(el) {
  return el.getClientRects().length > 0;
}

function inject(hostEl, { onReady, onFail }) {
  const { scriptUrl, embedClass } = INSTAGRAM_WIDGET;
  let settled = false;
  let observer = null;

  const ready = () => {
    if (settled === 'ready') return;
    settled = 'ready';
    clearTimeout(timer);
    observer?.disconnect();
    onReady?.();
  };
  const fail = () => {
    if (settled) return;
    settled = 'failed';
    onFail?.();
  };

  const embed = document.createElement('div');
  embed.className = embedClass;
  hostEl.appendChild(embed);

  // Positive signal: the provider populates the container. Kept alive after a
  // timeout failure so a slow widget can still replace the fallback.
  // Known limitation: any child element counts as success, so a provider
  // banner/spinner would count as content, and over-quota cannot be detected
  // reliably without the provider's real markup.
  observer = new MutationObserver(() => {
    if (embed.childElementCount > 0) ready();
  });
  observer.observe(embed, { childList: true, subtree: true });

  // Ad-blockers usually make the script silently no-op (no onerror), so an
  // empty container after the timeout is treated as a failure too.
  const timer = setTimeout(() => {
    if (embed.childElementCount === 0) fail();
  }, EMPTY_TIMEOUT_MS);

  // Never inject the provider script twice (re-mounts, multiple hosts).
  if (document.querySelector(`script[${SCRIPT_ATTR}]`)) return;
  const script = document.createElement('script');
  script.src = scriptUrl;
  script.async = true;
  script.setAttribute(SCRIPT_ATTR, '');
  script.onerror = () => {
    clearTimeout(timer);
    observer?.disconnect();
    script.remove();
    fail();
  };
  document.body.appendChild(script);
}

// Idempotent per host. Nothing is loaded until the host is on/near screen; a
// display:none host (news hidden on career routes) never intersects, so it
// never triggers the load.
export function mountInstagramWidget(hostEl, { onReady, onFail } = {}) {
  if (!hostEl || hostEl.dataset.igMounted) return;
  hostEl.dataset.igMounted = '1';

  if (!isInstagramWidgetConfigured()) {
    onFail?.();
    return;
  }

  const start = () => inject(hostEl, { onReady, onFail });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      start();
    }, { rootMargin: ROOT_MARGIN });
    io.observe(hostEl);
    return;
  }

  // No IntersectionObserver: load on idle, but only if the host is rendered.
  const idle = window.requestIdleCallback
    ? (cb) => window.requestIdleCallback(cb, { timeout: IDLE_FALLBACK_MS })
    : (cb) => setTimeout(cb, IDLE_FALLBACK_MS);
  idle(() => {
    if (isRendered(hostEl)) start();
    else delete hostEl.dataset.igMounted;
  });
}
