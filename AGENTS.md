# AGENTS.md

Guidance for coding agents (Codex and friends) working in this repository.

## What this is

A personal portfolio site, built as a **Turborepo monorepo** using **pnpm workspaces**.
Everything is TypeScript in `strict` mode — there is no JavaScript source left, and new
code should not introduce any.

```
apps/
  web/                    Next.js 16 App Router site, static export to GitHub Pages
packages/
  ui/                     @portfolio/ui — shared shadcn/ui component library
  eslint-config/          @portfolio/eslint-config — shared ESLint presets
  typescript-config/      @portfolio/typescript-config — shared tsconfig bases
```

## Commands

Run these from the repo root; Turborepo fans them out to the workspaces.

```bash
pnpm install          # install everything (pnpm only -- do not use npm or yarn)
pnpm dev              # start the dev server on http://localhost:3000
pnpm build            # production build (static export to apps/web/out)
pnpm check-types      # tsc --noEmit across all workspaces
pnpm lint             # ESLint across all workspaces
pnpm format           # prettier --write
pnpm web:lighthouse   # Lighthouse over apps/web/out (build first)
```

To target one workspace: `pnpm --filter web <script>` or `pnpm --filter @portfolio/ui <script>`.

## Conventions

**Package manager is pnpm.** The root `packageManager` field pins the version. Adding a
dependency with npm or yarn will produce a lockfile the repo does not use.

**TypeScript is strict.** `strict`, `noUncheckedIndexedAccess`, `noUnusedLocals`, and
`noUnusedParameters` are all on (see `packages/typescript-config/base.json`). Prefer fixing
the type over reaching for `any` or a non-null assertion. Indexed access returns
`T | undefined` — handle it rather than asserting it away.

**Imports.**
- Inside `apps/web`, the `@/*` alias maps to the app root (`@/lib/types`, `@/components/navbar`).
- Shared UI comes from the workspace package: `import { Button } from "@portfolio/ui/button"`,
  `import { cn } from "@portfolio/ui/lib/utils"`. Do **not** deep-import into `packages/ui/src`.
- Inside `packages/ui`, use relative imports (`../lib/utils`) — the `@/*` alias does not
  resolve there.

**`packages/ui` ships TypeScript source, not a build.** Next compiles it via
`transpilePackages: ["@portfolio/ui"]` in `apps/web/next.config.js`. Adding a new component means
adding a file under `packages/ui/src/components/` — the `exports` map picks it up by wildcard.

**Tailwind is v4, configured in CSS.** There is no `tailwind.config.ts` — the theme lives in
the `@theme` block of `apps/web/app/globals.css`, and an `@source` directive there points at
`../../packages/ui/src/**` so class names in the UI package are still scanned. Add design
tokens as CSS custom properties inside `@theme`, not as a JS config object. The enter/exit
animation utilities (`animate-in`, `slide-in-from-*`) come from `tw-animate-css`, imported at
the top of that file — Tailwind v4 has no `tailwindcss-animate` plugin.

**Components are shadcn/ui (new-york style).** `components.json` is configured with
`"tsx": true` and aliases pointing at `@portfolio/ui`, so `pnpm dlx shadcn@latest add <name>` will
land new components in the right place.

## Before you finish

Run `pnpm check-types` and `pnpm build`. Both must pass. `pnpm lint` should not introduce new
warnings.

## Deployment

`apps/web` is a **static export** (`output: 'export'`, `trailingSlash: true`) published to
GitHub Pages at `https://rahul-rocket.github.io/` by `.github/workflows/deploy-pages.yml` on
every push to `master`. There is no server: no API routes, no request-time database access.
Do not add a `route.ts` handler without also removing `output: 'export'`; the one shape the
export supports is a build-time GET (`dynamic = 'force-static'`).

`/blog` reads Postgres once, during `next build`, so publishing a post is a deploy. The
contact form POSTs to the Apps Script mailer in `scripts/contact-mailer/`. See CLAUDE.md for
both.

`public/v2/index.html` is a redirect stub: `/v2/` used to serve a second app (`apps/web-v2`),
since removed, and the stub keeps old links from landing on a 404.

## Notes and gotchas

- **Database is Neon Postgres via Drizzle**, not MongoDB. Schema lives in
  `apps/web/lib/db/schema.ts`, the client in `apps/web/lib/db/index.ts`, migrations in
  `apps/web/drizzle/`. Two tables: `contact_submissions` and `posts`. After changing the
  schema run `pnpm db:generate` (writes SQL) then `pnpm db:migrate` (applies it) from
  `apps/web`. Never hand-edit a generated migration that has already been applied.
- `apps/web/.env` is git-ignored; `apps/web/.env.example` is the tracked template. Add any new
  variable to the template in the same change that introduces it. Use Neon's **pooled**
  connection string (host contains `-pooler`).
- With `DATABASE_URL` unset, `/blog` falls back to `seedPosts` in `apps/web/lib/posts.ts` so
  dev and build work offline. That fallback only covers *missing config* — a query that fails
  against a configured database is left to throw. Do not widen it into a `try/catch`.
- **Brand logos are local, in `apps/web/components/brand-icons.tsx`.** lucide-react removed its
  brand icon set in v1, so `Github`, `Linkedin`, and `Twitter` are hand-rolled SVGs there.
  Everything else still comes from `lucide-react`. Do not re-import the brand names from lucide
  — they do not exist.
- **`next lint` was removed in Next 16.** `apps/web` lints through `eslint` directly. The web
  workspace deliberately does *not* pass `--max-warnings 0` (it carries pre-existing
  `react/no-unescaped-entities` and `no-img-element` warnings); `packages/ui` does.
- **ESLint is held at 8.** `eslint-config-next` is therefore pinned to `^15`, because v16
  requires ESLint >= 9. Moving to ESLint 9/10 means converting `packages/eslint-config` from
  `.eslintrc` objects to flat config; do the two together or not at all.
- The root `tests/` directory holds only an empty Python `__init__.py`. `apps/web` has no test
  runner wired up; the contact mailer's tests run with `pnpm contact-mailer:test`.
