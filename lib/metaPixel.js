export const META_PIXEL_ID = '1319458666711950';

/**
 * Safely fire a Meta Pixel standard or custom event.
 * No-ops gracefully when running on the server or if blocked by an ad-blocker.
 */
export function trackMetaEvent(eventName, params, options) {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;
  try {
    if (options) {
      window.fbq('track', eventName, params || {}, options);
    } else if (params) {
      window.fbq('track', eventName, params);
    } else {
      window.fbq('track', eventName);
    }
  } catch {
    // Never allow analytics errors to interrupt user flows
  }
}
