/**
 * Safe GTM dataLayer push (no PII). GTM loads from root layout.
 * @param {Record<string, unknown>} obj
 */
export function pushDataLayer(obj) {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(obj)
}
