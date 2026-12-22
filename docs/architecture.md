# Architecture

## Layout (`src/`)

| Path | Contents |
|---|---|
| `app/(auth)/login` | Login page |
| `app/(dashboard)/<module>/...` | Protected screens: `configuration`, `students`, `students-attendance`, `accounts`, `admission`, `users`, `tenants`, `settings` |
| `app/admission` | Public applicant login and form (no dashboard layout) |
| `components/common` | `buttons`, `tables`, `tabs`, `filter`, `export`, `PreLoader` |
| `components/form` | react-hook-form inputs |
| `components/dashboard` | `Sidebar`, `Header`, `menu-items.ts` (navigation) |
| `components/student/admission` | Admission form sections |
| `components/Homepage.tsx` | Marketing page for the root domain |
| `features/auth`, `features/students` | Auth provider/types, student constants and schema |
| `hooks` | `useSetupOptions` (dropdown data), `useBangladeshLocation` |
| `lib/api` | RTK Query endpoints |
| `lib` | `api.types.ts`, `apiQueryBuilder.ts`, `ApiErrorHandle.ts`, `redux/` |
| `utils`, `proxy.ts` | Subdomain and site type detection |

The root `api.ts` file is old request/response notes, not code.

## Tenancy

1. `proxy.ts` (Next 16's name for middleware) reads the host and sets the `x-subdomain` and `x-site-type` request headers: `admin`, `school` or `main`.
2. `app/layout.tsx` renders `HomePage` when the site type is `main`. Otherwise it renders `ReduxProvider` > `AuthProvider` > page, plus the toast container.
3. In the browser, `lib/api/baseApi.ts` sends `X-Tenant: <subdomain>` on every call.

There are two `getSubdomain` functions: `utils/subdomain.ts` (server, takes a host) and `utils/utils.ts` (client, reads `window`). Their rules differ.

## Auth

- The JWT is an HttpOnly `access_token` cookie, so requests use `credentials: "include"`. The frontend never reads the token.
- `features/auth/components/AuthProvider.tsx` calls `GET /auth/me`, fills `authSlice` and redirects to `/login` on error. Public routes: `/login`, `/admission`.
- Endpoints: `/auth/login`, `/auth/me`, `/auth/logout`. No role-based UI hiding yet; the backend enforces permissions.

## API layer

- One `baseApi`; each domain calls `baseApi.injectEndpoints` in its own file. New cache tags must be added to `tagTypes`.
- Lists: `IApiResponse<T[]>` with `buildPaginationQuery({ page, pageSize })`, which sends `Page` and `PageSize`. The backend allows 1-200, default 20.
- Errors: `getApiErrorMessage(error)` shows a toast. It reads `data.detail`, but the backend sends `data.message` (see [status](status.md)).

## Shared UI

| Component | Notes |
|---|---|
| `DataTable` | `data`, `columns` (`key`, `header`, `render`), `actions` (`view`, `edit`, `delete`, `print`), `rowKey`, `loading`, `pagination` (required) |
| `StatusBadge`, `TablePagination` | In `common/tables` |
| `ReusableTabs` | `tabs: { value, label, content }[]`, used by the module landing pages |
| `ReusableFilter` | Year/version/class/section/... filter bar |
| `ReportActions` | PDF, Excel and print from one `ReportConfig` |
| `Button` | `type`: `submit`, `cancel`, `reset`, `search`; `size`: `sm`, `md`, `lg` |
| `Form`, `FormField`, `FormSelect`, `FormCheckbox`, `FormRadio`, `FormTextarea`, `FormFile`, `GroupCheckboxDropdown` | `FormSelect` options are `{ id, name }` and a single option is auto-selected |
