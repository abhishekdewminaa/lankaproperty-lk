export const GA_MEASUREMENT_ID = 'G-W6X4MFWF3B';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Returns true if the current path is an internal admin route that should not
 * pollute public visitor analytics.
 */
function isInternalAdminPath(path: string): boolean {
  return /^\/admin(\/|$)/i.test(path);
}

/**
 * Sends a GA4 page_view event for SPA navigations (skips /admin routes).
 */
export function trackPageView(path: string, title?: string): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  if (isInternalAdminPath(path)) return;

  window.gtag('event', 'page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: title || document.title,
    send_to: GA_MEASUREMENT_ID,
  });
}

/**
 * Sends a typed GA4 custom event (skips /admin routes).
 */
export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean | undefined>
): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  if (isInternalAdminPath(window.location.pathname)) return;

  window.gtag('event', eventName, {
    ...params,
    send_to: GA_MEASUREMENT_ID,
  });
}
