# Schedora

Multi-tenant appointment-booking platform for service businesses (salons and barbershops first).

**Status:** Phase 1 (project foundation) in progress. Nothing here is production-ready.

## Stack

React, Vite, TypeScript, Tailwind CSS v4, shadcn/ui (Base UI). Planned: React Router, TanStack Query,
React Hook Form, Zod, Supabase (PostgreSQL, Auth, RLS), Resend, Vitest, Playwright, Vercel.

## Getting started

```bash
npm install
npm run dev
```

## Scripts

| Command                | Purpose                          |
| ---------------------- | -------------------------------- |
| `npm run dev`          | Start the dev server             |
| `npm run build`        | Type-check and build             |
| `npm run lint`         | Run ESLint                       |
| `npm run format`       | Format with Prettier             |
| `npm run format:check` | Check formatting without writing |

## Security notes

- Never commit real secrets. `.env` files are git-ignored; only `.env.example` (placeholders) is tracked.
- Tenant isolation and booking integrity will be enforced in PostgreSQL (RLS and transactional
  functions), not only in the UI.
