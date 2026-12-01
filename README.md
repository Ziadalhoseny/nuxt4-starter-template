# nuxt4-template

A high-performance, fully-typed **[Nuxt 4](https://nuxt.com) starter template**. Clean,
reusable structure; performance-first; maintainable & readable. See **[AGENTS.md](./AGENTS.md)**
for the full architecture & coding standards inherited by every project created from this template.

Built on **Nuxt 4.7** + **Vue 3.5** + **Tailwind CSS v4** + **Nitro 2** + **Vite 8**.
Verified with `npm run lint`, `npm run typecheck`, `npm run build`.

---

## Stack

- **Nuxt 4**, Vue 3 Composition API (`<script setup>`), strict TypeScript
- **Tailwind CSS v4** (`@import "tailwindcss";`, `@theme` tokens) via `@tailwindcss/vite`
- **`@nuxt/image`**, **`@nuxt/icon`**, **`@nuxt/fonts`** (+ `@nuxt/eslint`)
- **State:** `ref` / `computed` / `provide` / `inject` + `app/composables/` (no extra store dependency)
- SSR + hybrid rendering, Nitro; `@nuxt/eslint`, `vue-tsc`; CI

## Use this template

Enable *Settings → Template repository* once, then **“Use this template”**, or clone:

```bash
git clone https://github.com/<you>/nuxt4-template.git my-app
cd my-app
npm install
npm run dev
```

Copy `.env.example` → `.env` (gitignored). **Node.js `^22.22.3 || ^24.15.0 || >=26.0.0`, npm ≥ 11.**

## Scripts

| `npm run …` | |
| --- | --- |
| `dev` | dev server :3000 |
| `build` | production build → `.output` |
| `preview` | preview production build |
| `generate` | static site generation |
| `lint` / `lint:fix` | ESLint (`@nuxt/eslint`) |
| `typecheck` | `nuxt typecheck` (vue-tsc) |

## Project structure

```
nuxt4-template/
├── AGENTS.md                  # inherited standards
├── app/
│   ├── app.vue  app.config.ts  error.vue
│   ├── assets/css/main.css    # @import "tailwindcss"; + @theme tokens
│   ├── components/
│   │   ├── ui/                # base primitives  (Btn.vue -> <UiBtn>, Card.vue -> <UiCard>)
│   │   ├── layout/            # Header/Footer    -> <LayoutHeader> / <LayoutFooter>
│   │   └── landing/           # Hero/Features    -> <LandingHero> / <LandingFeatures> (+ Lazy*)
│   ├── composables/           # auto-imported; shared logic + provide/inject
│   ├── data/                  # static, non-reactive content/config arrays
│   ├── layouts/default.vue    # semantic <header><main><footer> + <slot/>
│   ├── middleware/ pages/ plugins/
│   ├── types/                 # shared TypeScript types
│   └── utils/                 # auto-imported pure helpers
├── server/                    # Nitro server-only (api/health.get.ts, middleware/, plugins/, utils/)
├── shared/                    # isomorphic types/utils (app + server)
├── public/  modules/
├── nuxt.config.ts  eslint.config.mjs  tsconfig.json  package.json
├── AGENTS.md  README.md  LICENSE  .gitignore  .gitattributes  .npmrc  .env.example
└── .github/workflows/ci.yml  # lint -> typecheck -> build
```

**Rules (see AGENTS.md):** `app/pages/index.vue` = `useSeoMeta` + compose `app/components/landing/*`;
no business logic / big arrays / raw markup in pages; data → `app/data`, logic → `app/composables`,
types → `app/types`; `<script setup>` ordered; no needless watchers/reactivity on static data;
`Lazy*` / `defineAsyncComponent` for below-the-fold; semantic HTML + `alt`.

## Performance

SSR + hybrid `routeRules`, `features.inlineStyles`, `experimental.payloadExtraction`,
Nitro `minify` + `compressPublicAssets`, `@nuxt/image`, `@nuxt/icon`, `@nuxt/fonts`, strict TS,
auto-imports, lazy sections, no default runtime bloat. `routeRules` examples are in `nuxt.config.ts`.

## Env & runtime config

`runtimeConfig` + `NUXT_*` env (secrets server-only). See `.env.example`.

## CI

`.github/workflows/ci.yml` → `npm ci` → `lint` → `typecheck` → `build` (Node 24). `package-lock.json` committed.
