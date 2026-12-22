@AGENTS.md

# School Management System (frontend)

Frontend of EDUM, a multi-tenant education institute management system (one subdomain per school).

**Stack:** Next.js 16 (App Router), React 19, TypeScript, Redux Toolkit + RTK Query, react-hook-form + zod 4, Tailwind 4, lucide-react, react-toastify, jsPDF / exceljs / xlsx.

**Backend:** `C:\VolumeD\SP-SELF\EducationSAS` (.NET 10), worked on in a separate chat. Read it for API contracts (`docs/features/*.md`, `src/API/Controllers`), but don't edit it from here unless asked.

## Commands

```bash
npm run dev           # open http://<school>.localhost:3000, plain localhost shows only the marketing page
npm run lint
npm run format        # Prettier
npx tsc --noEmit      # needs `npm install` first
```

Env (no `.env` file is committed): `NEXT_PUBLIC_API_URL` (API base, ending in `/api`), `NEXT_PUBLIC_BASE_URL`, `ROOT_DOMAIN` (default `ediniq.com`).

## Read only what you need

| Task | File |
|---|---|
| Routing, tenancy, auth, API layer, shared components | [docs/architecture.md](docs/architecture.md) |
| Adding or changing a CRUD screen | [docs/feature-recipe.md](docs/feature-recipe.md) |
| Which screens use the real API, known mismatches | [docs/status.md](docs/status.md) |

## Rules

- Server data goes through RTK Query (`src/lib/api/*Api.ts`, injected into `baseApi`). No ad-hoc `fetch`.
- Every API response is wrapped: lists are `{ items, message, pagination }`, everything else is `{ message, data }`.
- Never send `TenantId`. The school comes from the subdomain (`X-Tenant` header).
- Reuse `components/common` and `components/form` before writing new UI.
- Use the theme classes (`text-foreground`, `text-muted`, `bg-card`, `border-border`, `bg-primary`), not raw colors.
- Match the existing style: 4-space indent, `@/` imports, `I`-prefixed interfaces.
- When a screen gets wired to the API or a mismatch is fixed, update `docs/status.md`.
