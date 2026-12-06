/**
 * Provider-agnostic event tracking.
 *
 * Nothing is loaded here on purpose: the helpers push to whichever analytics
 * tag is present on the page (GTM `dataLayer`, `gtag`, Plausible, Umami) and
 * stay completely silent when none is installed. That keeps the conversion
 * events in the markup working before the analytics snippet is chosen, and
 * means swapping providers later needs no changes in the components.
 */

export type EventProps = Record<string, string | number | boolean | undefined>;

interface AnalyticsWindow extends Window {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  plausible?: (event: string, options?: { props?: EventProps }) => void;
  umami?: { track?: (event: string, props?: EventProps) => void };
}

export function track(event: string, props: EventProps = {}): void {
  if (typeof window === 'undefined') return;

  const view = window as AnalyticsWindow;
  const payload = { event, ...props };

  try {
    if (Array.isArray(view.dataLayer)) view.dataLayer.push(payload);
    else view.dataLayer = [payload];
  } catch {
    /* a blocked or frozen analytics global must never break the UI */
  }

  try {
    view.gtag?.('event', event, props);
  } catch {
    /* ignore vendor failures */
  }

  try {
    view.plausible?.(event, { props });
  } catch {
    /* ignore vendor failures */
  }

  try {
    view.umami?.track?.(event, props);
  } catch {
    /* ignore vendor failures */
  }

  if (import.meta.env.DEV) console.debug('[elforma:event]', event, props);
}
