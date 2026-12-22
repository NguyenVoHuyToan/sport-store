/**
 * Core Application Logger & Tracking Utility
 * 
 * Centralizes logging and interaction tracking. 
 * Can be easily integrated with platforms like Sentry, Datadog or Google Analytics.
 */

const isProduction = process.env.NODE_ENV === "production";

export const logger = {
  /**
   * Log critical application errors
   */
  error: (message: string, error?: unknown, context?: Record<string, unknown>) => {
    if (!isProduction) {
      console.error(`[ERROR] ${message}`, error, context || "");
    }
    // TODO: Send to Sentry (e.g. Sentry.captureException(error, { extra: context }))
  },

  /**
   * Log warning events or recoverable issues
   */
  warn: (message: string, context?: Record<string, unknown>) => {
    if (!isProduction) {
      console.warn(`[WARN] ${message}`, context || "");
    }
    // TODO: Send to logging service
  },

  /**
   * General debugging information
   */
  info: (message: string, data?: unknown) => {
    if (!isProduction) {
      console.info(`[INFO] ${message}`, data || "");
    }
  },

  /**
   * Track specific user interactions (analytics)
   * Example: trackEvent('ADD_TO_CART', { productId: '123', price: 500000 })
   */
  trackEvent: (eventName: string, properties?: Record<string, unknown>) => {
    if (!isProduction) {
      console.log(`[TRACK] Event: ${eventName}`, properties || "");
    }
    // TODO: Forward to Google Analytics / Mixpanel / Facebook Pixel
    // if (typeof window !== 'undefined' && window.dataLayer) {
    //   window.dataLayer.push({ event: eventName, ...properties });
    // }
  }
};
