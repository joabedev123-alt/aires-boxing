declare global {
  interface Window { dataLayer?: Record<string, unknown>[] }
}

/** Eventos de conversão. Nunca incluir dados pessoais. Sem GTM configurado, ficam só em memória. */
export function track(event: string) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event });
}
