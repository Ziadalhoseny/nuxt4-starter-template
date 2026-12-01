import type { LandingFeature } from '~/types/landing'

// Static landing content. Lives in app/data/, not inside the page or component.
export const hero = {
  heading: 'Build fast Nuxt 4 apps',
  tagline: 'A clean, reusable, performance-first starter. SSR, Tailwind v4, typed.',
  primaryCta: { label: 'Explore features', to: '#features' },
} as const

// Static dataset: a plain frozen array, no reactivity needed.
export const landingFeatures: readonly LandingFeature[] = Object.freeze([
  {
    id: 'performance',
    title: 'Performance first',
    description: 'SSR + hybrid rendering, inlined CSS, payload extraction, lazy sections, pre-compressed assets.',
    icon: 'lucide:gauge',
  },
  {
    id: 'typed',
    title: 'Fully typed',
    description: 'Strict TypeScript, auto-imports, generated Nuxt types, `<script setup>`.',
    icon: 'lucide:shield-check',
  },
  {
    id: 'clean',
    title: 'Clean architecture',
    description: 'ui / layout / landing components, composables, shared types, static data in app/data.',
    icon: 'lucide:layout-template',
  },
  {
    id: 'tailwind',
    title: 'Tailwind v4',
    description: 'CSS-native `@theme` design tokens, no scattered magic values.',
    icon: 'lucide:palette',
  },
])
