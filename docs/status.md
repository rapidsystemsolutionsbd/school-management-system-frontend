# Status (checked 2026-12-22)

Found by reading both codebases. Nothing was run against a live API.

## Screens

| State | Screens |
|---|---|
| Wired to API | Login; all of `configuration`; accounts setup (fee head, fee sub head, ledger, waiver); fee sub head configuration; period and SMS template; tenants; student registration (bulk save) |
| Partly wired | Student report (calls a missing endpoint); admission applicant login and form; role create/edit modal only |
| UI only (mock or local data) | Fee collection; fee amount, fixed fee, waiver, waiver list, fee sub head removal and list (dropdowns at most use the API); attendance take, update and reports; student update; admission configuration and test marks; users, roles list, permissions, user roles, user permissions, endpoint permissions; dashboard; settings |
| Check before relying on | Registration by Excel and the other student reports: no save or list call found |

Menu links with no page: `/accounts/reports`, `/teachers`, `/classes`, `/attendance`, `/exams`, `/fees`, `/reports`.

API files with no screen using their hooks: `feeAmountApi.ts`, `feeSubHeadRemovalApi.ts`. The backend also has APIs the UI can use next: attendances, admission configurations, users, admin permissions, audit logs.

## Frontend / backend mismatches

| # | Issue |
|---|---|
| 1 | Login and `me` return `{ data: { user } }`, but `IAuthResponse` reads `response.user`, so the Redux user is `undefined` and the header shows fallback text. |
| 2 | The backend user has `isSuperAdmin` and no `role`; `IUser` and `Header` expect `role`. |
| 3 | Errors are `{ message, errors }`, but `getApiErrorMessage` reads `data.detail`, so users see "Something went wrong!". Auth endpoints put their text in `data.error`. |
| 4 | `role.api.ts` uses `/api/roles` while other files omit `/api`, giving `/api/api/roles`. |
| 5 | `GET /student/students/filter` does not exist in `StudentsController`. |
| 6 | Single-item and mutation results are typed as the entity but arrive as `{ message, data }`. |
| 7 | `AddUser.tsx` uses `username`, `firstName`, `tenantId`; the API expects `email`, `fullName`, `password`, `roleIds`. |

Backend-side gaps (security and others): `EducationSAS/docs/known-gaps-and-roadmap.md`.

## Cleanup candidates

- `console.log` of the logged-in user (`authSlice`), tenant info (`app/layout.tsx`) and form errors (`Form.tsx`).
- `admission/admission-configuration/aapage.tsx` looks like a leftover copy.
- `README.md` is still the create-next-app default.
