# CRUD screen recipe

Reference implementation: `src/app/(dashboard)/configuration/shift-setup/` with `src/lib/api/shiftApi.ts`. Copy it instead of reading other features.

| File | Contents |
|---|---|
| `x.schema.ts` | zod schema; inputs stay strings |
| `x.types.ts` | `IXForm = z.infer<...>`, `IX` (adds `id`, numeric fields) |
| `x.constants.ts` | `getXDefaultValues(item?)` |
| `AddX.tsx` | Modal: `useForm` + `zodResolver`, `FormProvider`, resets on open, `onSubmit(values, id?)` |
| `page.tsx` | Page/pageSize state, query and mutations, `DataTable` columns and actions, `window.confirm` before delete |
| `lib/api/xApi.ts` | `getAll`, `getById`, `create`, `update`, `delete` with `providesTags` / `invalidatesTags` |

Then:

1. Add the tag to `tagTypes` in `lib/api/baseApi.ts`.
2. Add a menu entry in `components/dashboard/menu-items.ts`, or a tab in the module's `page.tsx`.
3. For dropdown use, map it in `hooks/useSetupOptions.ts`.

Notes:

- Convert numbers (`sl`) with `Number()` before sending.
- Check the field names against the backend ViewModel (`EducationSAS/src/ViewModel`) before writing types.
- `defaultPagination` is currently imported from `year-setup.constants`.
- `useSetupOptions` fetches eight lists at once, each only the first page (20 rows).
