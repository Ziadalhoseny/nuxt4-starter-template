# AGENTS.md — Nuxt 4 Starter Template Standards

Any project created from this template inherits the standards below. Follow them for all
work: **performance, maintainability, readability, scalable component architecture, clean code.**
Role assumed: Senior Frontend Architect / Nuxt 4 Expert.

---

## 1. Core Stack & Modules

- **Nuxt 4** + **Vue 3 Composition API** with `<script setup>` everywhere.
- **Tailwind CSS v4**: `@import "tailwindcss";` in `app/assets/css/main.css` (via `@tailwindcss/vite`),
  clean **`@theme` design tokens** instead of scattered magic values.
- **`@nuxt/image`**, **`@nuxt/icon`**, **`@nuxt/fonts`** installed & configured.
- **State:** local + shared state via Vue 3 Composition API (`ref`, `computed`, `provide`/`inject`)
  and composables in `app/composables/`. No extra global-store dependency required.

## 2. Directory Architecture & Auto-Import Naming

Follow Nuxt 4 `app/` conventions:

```
app/components/  app/composables/  app/data/  app/layouts/  app/pages/  app/types/  app/utils/  app/assets/css/main.css
```

- **`app/components/ui/`** — reusable base UI primitives (`Btn.vue` → `<UiBtn />`, `Card.vue` → `<UiCard />`)
  with clean TypeScript props, emits, slots.
- **`app/components/layout/`** — layout components (`Header.vue` → `<LayoutHeader />`, `Footer.vue` → `<LayoutFooter />`)
  rendered inside `app/layouts/default.vue`.
- **`app/components/landing/`** — modular section components (`Hero.vue` → `<LandingHero />`, `Features.vue` → `<LandingFeatures />`)
  composed inside `app/pages/index.vue`.
- **Avoid redundant folder prefixes in filenames** (`ui/Btn.vue`, not `ui/UiBtn.vue`); Nuxt derives `<UiBtn>` from the folder.
- Nuxt 4 `server/` (server-only) and `shared/` (isomorphic types/utils) remain available; keep server secrets out of `app/`.

## 3. Page, Data & Component Boundaries (`index.vue` Rule)

- **`app/pages/index.vue` is strictly page-level SEO (`useSeoMeta`) + composing/rendering section components** from `app/components/landing/`.
- **Never** keep business logic, large static arrays, or raw section markup inside `app/pages/index.vue`.
- **Static content/config arrays** → `app/data/` (or `app/constants/`); non-reactive, not wrapped in `ref`/`reactive`.
- **Shared logic** → `app/composables/`. **Shared types** → `app/types/`.

## 4. Performance, Semantics & Accessibility

- **No unnecessary watchers**, **no heavy reactive wrappers on static datasets**, **no redundant API calls**. Prefer `computed`.
- **Lazy loading / dynamic imports** (`Lazy*` prefix or `defineAsyncComponent`) for heavy below-the-fold sections (e.g. `<LazyLandingFeatures />`).
- **Semantic HTML**: `<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`, `<article>`, `<aside>`, `<button>`, `<a>` appropriately.
- **Meaningful `alt`** on media (empty `alt=""` only for decorative images); `@nuxt/image` `<NuxtImg>`.
- Accessible focus, contrast, `aria-*` where needed, reduced-motion respect. SSR + hybrid rendering, minimal JS, pre-compressed assets.

## 5. Maintainability & Readability

- **Clear, domain-accurate names** for files, variables, functions, composables.
- **`<script setup>` block order**: imports → types/props/emits → state/composables → `computed` → methods → lifecycle.
- **Early returns over deep nesting.**
- **Concise comments explaining *why* non-obvious logic exists**, not *what* obvious code already does.
- **Preserve exact existing behavior, business logic, and Tailwind styling** when refactoring or extracting code.

## 6. Quality Gates & Working Rules

- Keep `npm run lint`, `npm run typecheck`, `npm run build` **clean**. Strict TypeScript.
- Clean `.gitignore` (`node_modules`, `.nuxt`, `.output`, `.nitro`, `.cache`, `dist`, `.env`, `.env.*`, `!.env.example`).
- **Do not** modify core config files, overwrite files, or run `git push` without asking.
- **Before modifying core config files, overwriting files, or running `git push`, ask for confirmation
  and confirm the target GitHub repository URL and branch name first.**

---

## Project structure (this template)

```
nuxt4-template/
├── AGENTS.md                  # this file — inherited standards
├── app/
│   ├── app.vue  app.config.ts  error.vue
│   ├── assets/css/main.css    # @import "tailwindcss"; + @theme
│   ├── components/{ui,layout,landing}/
│   ├── composables/           # auto-imported; provide/inject + shared logic
│   ├── data/                  # static, non-reactive content/config
│   ├── layouts/default.vue    # semantic shell + <slot/>
│   ├── middleware/ pages/ plugins/
│   ├── types/                 # shared TypeScript types
│   └── utils/                 # auto-imported pure helpers
├── server/  shared/  public/  modules/
├── nuxt.config.ts  package.json  tsconfig.json  eslint.config.mjs
└── .gitignore  .env.example  .npmrc  .gitattributes  LICENSE  README.md
```
