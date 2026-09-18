/**
 * postJSON — small fetch wrapper for JSON POST requests with timeout/abort support.
 * Returns the parsed JSON body on any response (2xx/4xx/5xx) so callers can
 * inspect `ok`/`error` fields without needing to catch on non-2xx status.
 * Throws only on network failure or timeout.
 */
export async function postJSON(url, body, { timeoutMs = 10000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    let data = null;
    try {
      data = await response.json();
    } catch {
      data = null;
    }

    return { status: response.status, data };
  } finally {
    clearTimeout(timer);
  }
}
