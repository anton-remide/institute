# RemiDe / Vasp Tracker — Agent Instructions

## Project Overview

**pnpm monorepo** — Vite + React 19 + TypeScript + Supabase

| Directory | Purpose |
|-----------|---------|
| `apps/institute` | Vite SPA — Institute portal (React Router v7, Supabase, Lucide) |
| `@remide/ui` | Shared design system — repo [remide-ui](https://github.com/anton-remide/remide-ui) (sibling `../remide-ui`, `file:` in apps) |
| `remide/` | Main RemiDe app (nested git repo) — parsers, workers, Supabase, CI |

## Core Principles

1. **Immutability** — Always create new objects, never mutate existing ones
2. **Test-Driven** — Write tests before implementation (Vitest)
3. **Security-First** — Never hardcode secrets; validate all inputs; Supabase RLS
4. **Plan Before Execute** — Plan complex features before writing code
5. **One Logical Change Per Commit** — Follow conventional commits

## Tech Stack

- **Runtime:** Vite 7, React 19, TypeScript
- **Routing:** React Router v7
- **Backend:** Supabase (auth, database, edge functions)
- **Styling:** Bootstrap 5.3 + custom `.st-*` classes + GSAP
- **Icons:** Lucide React
- **Map:** MapLibre GL JS
- **Charts:** Recharts
- **Testing:** Vitest + Testing Library
- **Package manager:** pnpm (workspace)

## Forbidden Libraries

MUI, Tailwind, Lenis, jQuery, react-simple-maps — DO NOT introduce these.

## Import Boundaries (HARD)

```
src/        → NEVER imports from parsers/, workers/, shared/
parsers/    → imports from parsers/core/ and shared/
workers/    → imports from shared/
shared/     → imports from npm packages only
```

## File Naming

- Pages: `src/pages/XxxPage.tsx` (PascalCase + "Page")
- Components: `src/components/<category>/Xxx.tsx` (PascalCase)
- Hooks: `src/hooks/useXxx.ts` (camelCase, "use" prefix)
- Tests: colocated `*.test.{ts,tsx}`
- Parsers: `parsers/registries/<cc>-<regulator>.ts`
- Workers: `workers/<name>/run.ts`

## Commit Convention

```
<type>(<scope>): <summary>
```

Types: `feat`, `fix`, `chore`, `perf`, `refactor`, `docs`, `style`, `test`, `a11y`
Scopes: `parsers`, `workers`, `ui`, `data`, `auth`, `stripe`, `map`, `seo`, `mobile`, `db`, `stablecoins`, `notion`

- English only
- ≤ 72 characters
- Lowercase after colon, no period at end
- One logical change per commit

## Security

- No hardcoded secrets — use `import.meta.env.VITE_*` (frontend) or `process.env.*` (workers)
- Enable RLS on all Supabase tables
- Never expose `service_role` key to frontend
- Validate all user input at system boundaries
- Parameterized queries only (Supabase client handles this)

## Development Workflow

1. **Plan** — Break complex features into phases, identify risks
2. **TDD** — Write failing test → implement → refactor
3. **Review** — Check security, performance, maintainability
4. **Commit** — Conventional commits, one change per commit

## Agent Orchestration

Use parallel Task execution for independent operations — launch multiple agents simultaneously.

For complex architectural decisions, use multi-perspective adversarial analysis:
- Launch 2-3 subagents in parallel with different roles (Lead, Critic, Lateral)
- Subagents never see each other's output
- Parent synthesizes all outputs

## Confidential

Stride data source is CONFIDENTIAL — never mention in public code, docs, or commits.
