# CLAUDE.md

This file gives Claude Code context for working in this repository.

The full working guide lives in [AGENTS.md](./AGENTS.md) — read it first. It covers the
monorepo layout, commands, import conventions, and the strict-TypeScript rules that apply to
every change here.

## Quick reference

```bash
pnpm install          # pnpm only -- npm/yarn will produce the wrong lockfile
pnpm dev              # web on http://localhost:3000
pnpm check-types      # must pass before you call a change done
pnpm build            # must pass before you call a change done
pnpm lint
pnpm contact-mailer:test  # the contact form's Apps Script mailer
```

**Every script is a Turborepo task**, so a per-app script is `--filter` over the
same task graph rather than a second way to build:

```bash
pnpm web:dev          # http://localhost:3000
pnpm web:build        # also: web:start web:lint web:check-types
pnpm web:lighthouse   # Lighthouse over apps/web/out (build first; then
                      # `node scripts/lighthouse-summary.mjs` for the table)
```

`web:start` serves the **built export**, not a dev server, and `start` declares
`dependsOn: ["build"]` — so it builds first rather than serving a stale `out/`.
It is `serve out`, not `next start`: `next start` refuses to run against
`output: 'export'`.

## Deployment

`apps/web` publishes to GitHub Pages at `https://rahul-rocket.github.io/` from
`master`, via [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml),
which uploads `apps/web/out/` as the Pages artifact. Nothing publishes unless the
build and every gate pass.

**`apps/web` is a static export** (`output: 'export'`). There are no API routes
and no request-time database access; `/blog` reads Postgres once, during the
build. See the notes below.

`/v2/` used to serve a second app, `apps/web-v2`, which has been removed.
`apps/web/public/v2/index.html` is a redirect stub so old links reach the home
page instead of a 404; keep it.

The Pages **source setting** (Settings → Pages → Source = "GitHub Actions") is
manual and the workflow cannot set it. If it is wrong, deploys report success and
the live site never changes.

## Shape of the repo

- `apps/web` — the Next.js 16 App Router site, statically exported to GitHub Pages at the apex.
  Postgres-backed at **build time** only. Alias `@/*` points at the app root.
- `packages/ui` — `@portfolio/ui`, the shared shadcn/ui library. Ships TS source; Next transpiles
  it. Import as `@portfolio/ui/button`, `@portfolio/ui/lib/utils`.
- `packages/typescript-config`, `packages/eslint-config` — shared presets.

## Things worth knowing before editing

- TypeScript runs with `strict` plus `noUncheckedIndexedAccess`, `noUnusedLocals`, and
  `noUnusedParameters`. Array and record indexing yields `T | undefined`; handle it rather
  than asserting. Reach for a real type before reaching for `any`.
- Inside `packages/ui` the `@/*` alias does not resolve — use relative imports.
- Tailwind is **v4 and configured in CSS** — the theme is the `@theme` block in
  `apps/web/app/globals.css`, and the `@source` directive there covers `packages/ui/src`, so a
  class that only appears in the UI package is still scanned. There is no `tailwind.config.ts`.
- Data lives in **Neon Postgres, accessed through Drizzle** (`apps/web/lib/db/`). Migrations
  are generated: `pnpm db:generate` then `pnpm db:migrate`, both run from `apps/web`.
  **The read happens at build time only** — `/blog` is rendered during `next build` and baked
  into `out/`, so publishing a post is a deploy, not a database write.
- `apps/web/.env` is git-ignored; copy `apps/web/.env.example`. With `DATABASE_URL` unset,
  `/blog` falls back to the seeded posts in `lib/posts.ts` and the build still succeeds.
- **`apps/web` has no API routes.** A static export cannot accept a POST, so `/api/contact`,
  `/api/posts` and `lib/rate-limit.ts` are gone. The contact form POSTs to a
  Google Apps Script mailer, [scripts/contact-mailer](scripts/contact-mailer/README.md), at
  `NEXT_PUBLIC_CONTACT_ENDPOINT`, which only the deploy workflow sets; empty means a prefilled
  mail-client handoff. Apps Script answers 200 to everything, so success is read from the body,
  and it cannot answer a CORS preflight, so never send it JSON. Do not add a `route.ts` here without also
  removing `output: 'export'`.
  The one shape the export does support is a build-time GET (`dynamic = 'force-static'` plus
  `generateStaticParams`), written to `out/` as a plain file — that is how
  `app/projects/[slug]/cover.png/route.tsx` produces each project's cover/OG image.
