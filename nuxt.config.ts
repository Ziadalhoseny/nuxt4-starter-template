// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  // Pin the compatibility date so upgrades don't silently change behavior.
  // Bump intentionally when adopting new Nuxt features.
  // https://nuxt.com/docs/getting-started/upgrade#compatibility-date
  compatibilityDate: '2025-07-15',

  devtools: { enabled: true },

  modules: [
    // Official ESLint integration. `npm run lint` -> `eslint .`
    '@nuxt/eslint',
    // Performance: optimized images, on-demand icons, automatic web-font optimization.
    '@nuxt/image',
    '@nuxt/icon',
    '@nuxt/fonts',
  ],

  // ---- Type safety (zero runtime cost) ----
  typescript: {
    strict: true,
    // Type-check via `npm run typecheck` + CI, not on every dev request.
    typeCheck: false,
  },

  // Global stylesheet entry. Tailwind CSS v4 via @tailwindcss/vite (`@import "tailwindcss"`).
  css: ['~/assets/css/main.css'],

  // Tailwind CSS v4 as a Vite plugin. https://tailwindcss.com/docs/installation/using-vite
  vite: {
    plugins: [tailwindcss()],
  },

  // ---- Rendering ----
  // Full SSR with hybrid rendering; opt into caching/prerender per route below.
  ssr: true,

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      // <meta charset> and <meta viewport> are emitted automatically by Nuxt.
    },
  },

  // ---- Performance defaults (explicit; these match Nuxt's tuned defaults) ----
  features: {
    // Inline critical CSS for SSR'd Vue components -> fewer render-blocking requests.
    inlineStyles: true,
  },
  experimental: {
    // Extract payloads for prerendered/cached routes so client navigation skips re-fetching.
    payloadExtraction: true,
  },

  // ---- Hybrid rendering (Nitro route rules) ----
  // Nothing is prerendered/cached by default; opt in per route. Examples:
  routeRules: {
    // '/': { prerender: true }, // build-time HTML, no runtime render
    // '/blog/**': { isr: 3600 }, // incremental static regeneration
    // '/docs/**': { swr: 600 }, // stale-while-revalidate caching
    // '/api/health': { cache: { maxAge: 30 } }, // cache an endpoint
    // '/admin/**': { ssr: false }, // client-only rendering
    // '/landing': { noScripts: true }, // ship zero JS for a page
  },

  // ---- Nitro (server engine) ----
  nitro: {
    minify: true, // minify server output
    compressPublicAssets: true, // pre-compress static assets (gzip + brotli)
    // preset: 'node-server', // deployment target (vercel/cloudflare/static/...)
  },

  // ---- Runtime config (env-driven; secrets stay server-side) ----
  // https://nuxt.com/docs/guide/going-further/runtime-config
  runtimeConfig: {
    // server-only; override with NUXT_API_SECRET
    apiSecret: '',
    public: {
      // exposed to the client; override with NUXT_PUBLIC_*
    },
  },
})
