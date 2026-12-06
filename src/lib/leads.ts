/**
 * Trial lead delivery.
 *
 * The site is static, so the endpoint is injected at build time through
 * `PUBLIC_TRIAL_ENDPOINT`. Anything that accepts `multipart/form-data` and
 * answers 2xx works (Formspree, Getform, a Cloudflare Worker, a Google Apps
 * Script web app...). When it is not configured the form reports an honest
 * failure instead of pretending the lead was saved.
 */

const endpoint = String(import.meta.env.PUBLIC_TRIAL_ENDPOINT ?? '').trim();

export const trialEndpoint = endpoint;

/** WhatsApp number in international format, digits only (e.g. 201012345678). */
export const whatsappNumber = String(import.meta.env.PUBLIC_WHATSAPP_NUMBER ?? '').replace(/\D/g, '');

/** `https://wa.me/<number>` without the query string; empty when unconfigured. */
export const whatsappBase = whatsappNumber ? `https://wa.me/${whatsappNumber}` : '';

export type LeadResult = { ok: true } | { ok: false; reason: string };

const TIMEOUT_MS = 12_000;

/**
 * POST the form's own fields so the endpoint receives exactly what the visitor
 * saw, plus the metadata needed to tell which surface converted.
 */
export async function submitLead(form: HTMLFormElement): Promise<LeadResult> {
  if (!trialEndpoint) {
    console.error(
      '[elforma] PUBLIC_TRIAL_ENDPOINT is not set — trial leads cannot be delivered. See .env.example.'
    );
    return { ok: false, reason: 'unconfigured' };
  }

  const body = new FormData(form);
  body.append('source', form.dataset.trialSource ?? 'unknown');
  body.append('page', window.location.pathname);
  body.append('locale', document.documentElement.lang || 'ar');
  body.append('submittedAt', new Date().toISOString());

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(trialEndpoint, {
      method: 'POST',
      body,
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });

    if (!response.ok) return { ok: false, reason: `http_${response.status}` };
    return { ok: true };
  } catch (error) {
    const aborted = error instanceof DOMException && error.name === 'AbortError';
    return { ok: false, reason: aborted ? 'timeout' : 'network' };
  } finally {
    window.clearTimeout(timeout);
  }
}
