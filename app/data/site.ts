import type { SiteInfo } from '~/types/site'

// Static, non-reactive site data. Imported explicitly; never wrapped in ref/reactive.
export const site: SiteInfo = {
  name: 'Nuxt 4 Template',
  description: 'A high-performance, fully-typed Nuxt 4 starter template.',
  url: 'https://example.com',
}
