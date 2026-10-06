// "use client";

// import * as React from "react";

// import {
//     Check,
//     CheckSquare,
//     Lock,
//     Shield,
//     X,
// } from "lucide-react";

// import {
//     FormProvider,
//     useForm,
// } from "react-hook-form";

// import {
//     Button,
// } from "@/components/common/buttons";

// import {
//     FormField,
// } from "@/components/form";

// import { cn } from "@/lib/utils";

// import type {
//     IRole,
//     Permission,
//     RoleModule,
// } from "./role.types";

// /* =====================================================
//    Demo Modules
//    Replace this with RTK Query data later
// ===================================================== */

// const modules: RoleModule[] = [
//     {
//         path: "users",
//         name: "Users",
//         permissions: [
//             "add",
//             "edit",
//             "delete",
//             "view",
//         ],
//     },
//     {
//         path: "students",
//         name: "Students",
//         permissions: [
//             "add",
//             "edit",
//             "delete",
//             "view",
//         ],
//     },
//     {
//         path: "teachers",
//         name: "Teachers",
//         permissions: [
//             "add",
//             "edit",
//             "delete",
//             "view",
//         ],
//     },
//     {
//         path: "classes",
//         name: "Classes",
//         permissions: [
//             "add",
//             "edit",
//             "delete",
//             "view",
//         ],
//     },
//     {
//         path: "attendance",
//         name: "Attendance",
//         permissions: [
//             "add",
//             "edit",
//             "view",
//         ],
//     },
//     {
//         path: "exams",
//         name: "Exams",
//         permissions: [
//             "add",
//             "edit",
//             "delete",
//             "view",
//         ],
//     },
//     {
//         path: "fees",
//         name: "Fees",
//         permissions: [
//             "add",
//             "edit",
//             "delete",
//             "view",
//         ],
//     },
// ];

// /* =====================================================
//    Form Values
// ===================================================== */

// interface RoleFormValues {
//     role: string;
//     description: string;
// }

// /* =====================================================
//    Permission State
// ===================================================== */

// type PermissionState = Record<
//     string,
//     Permission[]
// >;

// /* =====================================================
//    Helpers
// ===================================================== */

// function createEmptyPermissions(
//     moduleList: RoleModule[],
// ): PermissionState {
//     return moduleList.reduce(
//         (acc, module) => {
//             acc[module.name] = [];
//             return acc;
//         },
//         {} as PermissionState,
//     );
// }

// /* =====================================================
//    Page
// ===================================================== */

// interface CreateRolePageProps {
//     open: boolean;
//     onClose: () => void;
// }

// export default function CreateRolePage({
//     open,
//     onClose,
// }: CreateRolePageProps) {
//     const form = useForm<RoleFormValues>({
//         defaultValues: {
//             role: "",
//             description: "",
//         },
//     });

//     const {
//         handleSubmit,
//         reset,
//     } = form;

//     const [
//         permissions,
//         setPermissions,
//     ] = React.useState<PermissionState>(
//         () => createEmptyPermissions(modules),
//     );

//     const [
//         submitting,
//         setSubmitting,
//     ] = React.useState(false);

//     /* =================================================
//        Select All Modules
//     ================================================= */

//     const allPermissionsSelected =
//         modules.length > 0 &&
//         modules.every(
//             (module) =>
//                 permissions[module.name]?.length ===
//                 module.permissions.length,
//         );


//     const handleSelectAllModules = () => {
//         if (allPermissionsSelected) {
//             setPermissions(
//                 createEmptyPermissions(modules),
//             );

//             return;
//         }

//         const updated =
//             modules.reduce(
//                 (acc, module) => {
//                     acc[module.name] = [
//                         ...module.permissions,
//                     ];

//                     return acc;
//                 },
//                 {} as PermissionState,
//             );

//         setPermissions(updated);
//     };

//     /* =================================================
//        Select All Single Module
//     ================================================= */

//     const handleSelectAllModule = (
//         moduleName: string,
//     ) => {
//         const selectedModule = modules.find(
//             (item) =>
//                 item.name === moduleName,
//         );

//         if (!selectedModule) {
//             return;
//         }

//         const current =
//             permissions[moduleName] ?? [];

//         const allSelected =
//             current.length ===
//             selectedModule.permissions.length;

//         setPermissions((previous) => ({
//             ...previous,
//             [moduleName]: allSelected
//                 ? []
//                 : [...selectedModule.permissions],
//         }));
//     };

//     /* =================================================
//        Single Permission
//     ================================================= */

//     const handlePermissionChange = (
//         moduleName: string,
//         permission: Permission,
//         checked: boolean,
//     ) => {
//         setPermissions((previous) => {
//             const current =
//                 previous[moduleName] ?? [];

//             if (checked) {
//                 if (
//                     current.includes(permission)
//                 ) {
//                     return previous;
//                 }

//                 return {
//                     ...previous,
//                     [moduleName]: [
//                         ...current,
//                         permission,
//                     ],
//                 };
//             }

//             return {
//                 ...previous,
//                 [moduleName]:
//                     current.filter(
//                         (item) =>
//                             item !== permission,
//                     ),
//             };
//         });
//     };

//     /* =================================================
//        Reset
//     ================================================= */

//     const handleReset = () => {
//         reset({
//             role: "",
//             description: "",
//         });

//         setPermissions(
//             createEmptyPermissions(modules),
//         );
//     };

//     /* =================================================
//        Submit
//     ================================================= */

//     const onSubmit = async (
//         values: RoleFormValues,
//     ) => {
//         const permissionModules =
//             modules
//                 .map((module) => ({
//                     path: module.path,
//                     name: module.name,
//                     permissions:
//                         permissions[
//                         module.name
//                         ] ?? [],
//                 }))
//                 .filter(
//                     (module) =>
//                         module.permissions.length >
//                         0,
//                 );

//         if (
//             permissionModules.length === 0
//         ) {
//             alert(
//                 "At least one permission must be selected.",
//             );

//             return;
//         }

//         try {
//             setSubmitting(true);

//             const payload: IRole = {
//                 role: values.role.trim(),
//                 description:
//                     values.description.trim(),
//                 permissionModules,
//             };

//             console.log(
//                 "Role Payload:",
//                 payload,
//             );

//             /*
//              * Later:
//              *
//              * await createRole(payload).unwrap();
//              *
//              * RTK Query will be added here.
//              */

//             await new Promise(
//                 (resolve) =>
//                     setTimeout(
//                         resolve,
//                         700,
//                     ),
//             );

//             reset();

//             setPermissions(
//                 createEmptyPermissions(modules),
//             );

//             onClose();
//         } finally {
//             setSubmitting(false);
//         }
//     };


//     return (
//         <FormProvider {...form}>
//             <div
//                 className="
//                 fixed inset-0 z-[100]
//                 flex items-center justify-center
//                 bg-foreground/40
//                 p-4
//                 backdrop-blur-sm
//             "
//                 onMouseDown={onClose}
//             >
//                 <div
//                     role="dialog"
//                     aria-modal="true"
//                     aria-labelledby="create-role-title"
//                     className="
//                     flex
//                     max-h-[92vh]
//                     w-full
//                     max-w-5xl
//                     flex-col
//                     overflow-hidden
//                     rounded-2xl
//                     border border-border
//                     bg-card
//                     shadow-2xl
//                 "
//                     onMouseDown={(event) =>
//                         event.stopPropagation()
//                     }
//                 >
//                     {/* =================================================
//                     Page Header
//                 ================================================= */}

//                     <div
//                         className="
//         flex items-center justify-between
//         border-b border-border
//         px-5 py-4
//         sm:px-6
//     "
//                     >
//                         <div className="flex items-center gap-3">
//                             <div
//                                 className="
//                 flex size-11
//                 items-center justify-center
//                 rounded-xl
//                 bg-primary-50
//                 text-primary
//             "
//                             >
//                                 <Shield className="size-5" />
//                             </div>

//                             <div>
//                                 <h2
//                                     id="create-role-title"
//                                     className="
//                     text-xl
//                     font-bold
//                     tracking-tight
//                     text-foreground
//                 "
//                                 >
//                                     Create Role
//                                 </h2>

//                                 <p className="mt-0.5 text-sm text-muted">
//                                     Create a role and configure its permissions.
//                                 </p>
//                             </div>
//                         </div>

//                         <button
//                             type="button"
//                             onClick={onClose}
//                             aria-label="Close"
//                             className="
//             inline-flex size-9
//             items-center justify-center
//             rounded-lg
//             text-muted
//             transition-colors
//             hover:bg-muted-background
//             hover:text-foreground
//             cursor-pointer
//         "
//                         >
//                             <X className="size-5" />
//                         </button>
//                     </div>

//                     {/* =================================================
//                     Form
//                 ================================================= */}

//                     <form
//                         onSubmit={handleSubmit(
//                             onSubmit,
//                         )}
//                         className="
//                        flex
//         min-h-0
//         flex-1
//         flex-col
//                     "
//                     >
//                         <div className="min-h-0 flex-1 overflow-y-auto">
//                             {/* =================================================
//                         Role Information
//                     ================================================= */}

//                             <section className="p-5 sm:p-6">
//                                 <div
//                                     className="
//                                 mb-5
//                                 flex items-center gap-3
//                                 border-b border-border
//                                 pb-4
//                             "
//                                 >
//                                     <div
//                                         className="
//                                     flex size-9
//                                     items-center justify-center
//                                     rounded-lg
//                                     bg-primary-50
//                                     text-primary
//                                 "
//                                     >
//                                         <Lock className="size-4.5" />
//                                     </div>

//                                     <div>
//                                         <h2
//                                             className="
//                                         text-base
//                                         font-semibold
//                                         text-foreground
//                                     "
//                                         >
//                                             Role Information
//                                         </h2>

//                                         <p className="text-xs text-muted">
//                                             Define the basic
//                                             role information.
//                                         </p>
//                                     </div>
//                                 </div>

//                                 <div
//                                     className="
//                                 grid
//                                 grid-cols-1
//                                 gap-5
//                                 lg:grid-cols-2
//                             "
//                                 >
//                                     <FormField<RoleFormValues>
//                                         name="role"
//                                         label="Role Name"
//                                         required
//                                         placeholder="e.g. Teacher"
//                                         autoComplete="off"
//                                     />

//                                     <FormField<RoleFormValues>
//                                         name="description"
//                                         label="Description"
//                                         placeholder="Describe this role"
//                                     />
//                                 </div>
//                             </section>

//                             {/* =================================================
//                         Permissions
//                     ================================================= */}

//                             <section
//                                 className="
//                             border-t border-border
//                             p-5 sm:p-6
//                         "
//                             >
//                                 <div
//                                     className="
//                                 mb-5
//                                 flex flex-col
//                                 gap-4
//                                 sm:flex-row
//                                 sm:items-center
//                                 sm:justify-between
//                             "
//                                 >
//                                     <div
//                                         className="
//                                     flex items-center gap-3
//                                 "
//                                     >
//                                         <div
//                                             className="
//                                         flex size-9
//                                         items-center justify-center
//                                         rounded-lg
//                                         bg-primary-50
//                                         text-primary
//                                     "
//                                         >
//                                             <CheckSquare className="size-4.5" />
//                                         </div>

//                                         <div>
//                                             <h2
//                                                 className="
//                                             text-base
//                                             font-semibold
//                                             text-foreground
//                                         "
//                                             >
//                                                 Permissions &
//                                                 Access Control
//                                             </h2>

//                                             <p className="text-xs text-muted">
//                                                 Select the
//                                                 permissions this
//                                                 role can access.
//                                             </p>
//                                         </div>
//                                     </div>

//                                     {/* Select All */}

//                                     <button
//                                         type="button"
//                                         onClick={
//                                             handleSelectAllModules
//                                         }
//                                         className={cn(
//                                             "inline-flex",
//                                             "items-center gap-2",
//                                             "rounded-lg",
//                                             "border border-border",
//                                             "px-3 py-2",
//                                             "text-sm font-medium",
//                                             "transition-colors",
//                                             "cursor-pointer",
//                                             allPermissionsSelected
//                                                 ? [
//                                                     "border-primary",
//                                                     "bg-primary-50",
//                                                     "text-primary",
//                                                 ]
//                                                 : [
//                                                     "text-foreground",
//                                                     "hover:border-primary-200",
//                                                     "hover:bg-primary-50",
//                                                     "hover:text-primary",
//                                                 ],
//                                         )}
//                                     >
//                                         <span
//                                             className={cn(
//                                                 "flex size-4",
//                                                 "items-center justify-center",
//                                                 "rounded border",
//                                                 allPermissionsSelected
//                                                     ? [
//                                                         "border-primary",
//                                                         "bg-primary",
//                                                         "text-primary-foreground",
//                                                     ]
//                                                     : [
//                                                         "border-input",
//                                                         "bg-card",
//                                                     ],
//                                             )}
//                                         >
//                                             {allPermissionsSelected && (
//                                                 <Check className="size-3" />
//                                             )}
//                                         </span>

//                                         Select All
//                                     </button>
//                                 </div>

//                                 {/* =================================================
//                             Permission Table
//                         ================================================= */}

//                                 <div
//                                     className="
//                                 overflow-hidden
//                                 rounded-xl
//                                 border border-border
//                             "
//                                 >
//                                     <div className="overflow-x-auto">
//                                         <table className="w-full min-w-[760px] border-collapse">
//                                             <thead>
//                                                 <tr
//                                                     className="
//                                                 border-b
//                                                 border-border
//                                                 bg-muted-background
//                                             "
//                                                 >
//                                                     <th
//                                                         className="
//                                                     w-14
//                                                     px-4 py-3
//                                                     text-left
//                                                     text-xs
//                                                     font-semibold
//                                                     text-muted
//                                                 "
//                                                     >
//                                                         #
//                                                     </th>

//                                                     <th
//                                                         className="
//                                                     min-w-[190px]
//                                                     px-4 py-3
//                                                     text-left
//                                                     text-xs
//                                                     font-semibold
//                                                     text-muted
//                                                 "
//                                                     >
//                                                         Module
//                                                     </th>

//                                                     <th
//                                                         className="
//                                                     w-28
//                                                     px-4 py-3
//                                                     text-left
//                                                     text-xs
//                                                     font-semibold
//                                                     text-muted
//                                                 "
//                                                     >
//                                                         Access
//                                                     </th>

//                                                     <th
//                                                         className="
//                                                     px-4 py-3
//                                                     text-left
//                                                     text-xs
//                                                     font-semibold
//                                                     text-muted
//                                                 "
//                                                     >
//                                                         Permissions
//                                                     </th>
//                                                 </tr>
//                                             </thead>

//                                             <tbody>
//                                                 {modules.map(
//                                                     (
//                                                         module,
//                                                         index,
//                                                     ) => {
//                                                         const selected =
//                                                             permissions[
//                                                             module
//                                                                 .name
//                                                             ] ??
//                                                             [];

//                                                         const allSelected =
//                                                             selected.length ===
//                                                             module
//                                                                 .permissions
//                                                                 .length;

//                                                         const partiallySelected =
//                                                             selected.length >
//                                                             0 &&
//                                                             !allSelected;

//                                                         return (
//                                                             <tr
//                                                                 key={
//                                                                     module.name
//                                                                 }
//                                                                 className="
//                                                             border-b
//                                                             border-border
//                                                             last:border-b-0
//                                                             transition-colors
//                                                             hover:bg-muted-background/40
//                                                         "
//                                                             >
//                                                                 {/* Number */}

//                                                                 <td
//                                                                     className="
//                                                                 px-4 py-4
//                                                                 align-top
//                                                                 text-sm
//                                                                 text-muted
//                                                             "
//                                                                 >
//                                                                     {index +
//                                                                         1}
//                                                                 </td>

//                                                                 {/* Module */}

//                                                                 <td
//                                                                     className="
//                                                                 px-4 py-4
//                                                                 align-top
//                                                             "
//                                                                 >
//                                                                     <div>
//                                                                         <p
//                                                                             className="
//                                                                         text-sm
//                                                                         font-semibold
//                                                                         text-foreground
//                                                                     "
//                                                                         >
//                                                                             {
//                                                                                 module.name
//                                                                             }
//                                                                         </p>

//                                                                         <p
//                                                                             className="
//                                                                         mt-0.5
//                                                                         text-xs
//                                                                         text-muted
//                                                                     "
//                                                                         >
//                                                                             /
//                                                                             {
//                                                                                 module.path
//                                                                             }
//                                                                         </p>
//                                                                     </div>
//                                                                 </td>

//                                                                 {/* Module Select All */}

//                                                                 <td
//                                                                     className="
//                                                                 px-4 py-4
//                                                                 align-top
//                                                             "
//                                                                 >
//                                                                     <button
//                                                                         type="button"
//                                                                         onClick={() =>
//                                                                             handleSelectAllModule(
//                                                                                 module.name,
//                                                                             )
//                                                                         }
//                                                                         className="
//                                                                     flex
//                                                                     items-center
//                                                                     gap-2
//                                                                     cursor-pointer
//                                                                 "
//                                                                     >
//                                                                         <span
//                                                                             className={cn(
//                                                                                 "flex size-5",
//                                                                                 "items-center",
//                                                                                 "justify-center",
//                                                                                 "rounded-md",
//                                                                                 "border",
//                                                                                 "transition-colors",
//                                                                                 allSelected
//                                                                                     ? [
//                                                                                         "border-primary",
//                                                                                         "bg-primary",
//                                                                                         "text-primary-foreground",
//                                                                                     ]
//                                                                                     : partiallySelected
//                                                                                         ? [
//                                                                                             "border-primary",
//                                                                                             "bg-primary-200",
//                                                                                         ]
//                                                                                         : [
//                                                                                             "border-input",
//                                                                                             "bg-card",
//                                                                                         ],
//                                                                             )}
//                                                                         >
//                                                                             {allSelected && (
//                                                                                 <Check className="size-3.5" />
//                                                                             )}

//                                                                             {partiallySelected && (
//                                                                                 <span className="size-2 rounded-sm bg-primary" />
//                                                                             )}
//                                                                         </span>

//                                                                         <span className="text-xs font-medium text-muted">
//                                                                             All
//                                                                         </span>
//                                                                     </button>
//                                                                 </td>

//                                                                 {/* Permissions */}

//                                                                 <td
//                                                                     className="
//                                                                 px-4 py-4
//                                                             "
//                                                                 >
//                                                                     <div
//                                                                         className="
//                                                                     flex
//                                                                     flex-wrap
//                                                                     gap-x-5
//                                                                     gap-y-3
//                                                                 "
//                                                                     >
//                                                                         {module.permissions.map(
//                                                                             (
//                                                                                 permission,
//                                                                             ) => {
//                                                                                 const checked =
//                                                                                     selected.includes(
//                                                                                         permission,
//                                                                                     );

//                                                                                 return (
//                                                                                     <label
//                                                                                         key={
//                                                                                             permission
//                                                                                         }
//                                                                                         className="
//                                                                                     inline-flex
//                                                                                     items-center
//                                                                                     gap-2
//                                                                                     cursor-pointer
//                                                                                 "
//                                                                                     >
//                                                                                         <input
//                                                                                             type="checkbox"
//                                                                                             checked={
//                                                                                                 checked
//                                                                                             }
//                                                                                             onChange={(
//                                                                                                 event,
//                                                                                             ) =>
//                                                                                                 handlePermissionChange(
//                                                                                                     module.name,
//                                                                                                     permission,
//                                                                                                     event
//                                                                                                         .target
//                                                                                                         .checked,
//                                                                                                 )
//                                                                                             }
//                                                                                             className="
//                                                                                         size-4
//                                                                                         cursor-pointer
//                                                                                         accent-primary
//                                                                                     "
//                                                                                         />

//                                                                                         <span
//                                                                                             className="
//                                                                                         text-xs
//                                                                                         font-medium
//                                                                                         capitalize
//                                                                                         text-foreground
//                                                                                     "
//                                                                                         >
//                                                                                             {
//                                                                                                 permission
//                                                                                             }
//                                                                                         </span>
//                                                                                     </label>
//                                                                                 );
//                                                                             },
//                                                                         )}
//                                                                     </div>
//                                                                 </td>
//                                                             </tr>
//                                                         );
//                                                     },
//                                                 )}
//                                             </tbody>
//                                         </table>
//                                     </div>
//                                 </div>
//                             </section>
//                         </div>
//                         {/* =================================================
//                         Footer Actions
//                     ================================================= */}

//                         <div
//                             className="
//                             flex flex-col-reverse
//                             gap-3
//                             border-t border-border
//                             bg-muted-background/30
//                             p-5
//                             sm:flex-row
//                             sm:justify-end
//                             sm:p-6
//                         "
//                         >
//                             <Button
//                                 type="cancel"
//                                 size="md"
//                                 onClick={onClose}
//                             />

//                             <Button
//                                 type="reset"
//                                 size="md"
//                                 onClick={handleReset}
//                             />

//                             <Button
//                                 type="submit"
//                                 size="md"
//                                 loading={submitting}
//                                 loadingText="Creating..."
//                             />
//                         </div>
//                     </form>
//                 </div>
//             </div>
//         </FormProvider>
//     );
// }

"use client";

import * as React from "react";

import {
    FormProvider,
    useForm,
} from "react-hook-form";

import {
    Shield,
    X,
} from "lucide-react";

import {
    Button,
} from "@/components/common/buttons";

import {
    FormField,
} from "@/components/form";

import {
    IRole,
    IRoleForm,
} from "./role.types";

import {
    ROLE_DEFAULT_VALUES,
} from "./role.constants";
import { useCreateRoleMutation, useUpdateRoleMutation } from "@/lib/api/role.api";


interface AddRoleProps {
    open: boolean;
    onClose: () => void;
    role?: IRole | null;
}

export default function AddRole({
    open,
    onClose,
    role,
}: AddRoleProps) {
    const form = useForm<IRoleForm>({
        defaultValues: ROLE_DEFAULT_VALUES,
    });

    const {
        reset,
        handleSubmit,
    } = form;

    const [
        createRole,
        {
            isLoading: isCreating,
        },
    ] = useCreateRoleMutation();

    const [
        updateRole,
        {
            isLoading: isUpdating,
        },
    ] = useUpdateRoleMutation();

    const isEditMode = Boolean(role);

    React.useEffect(() => {
        if (!open) {
            return;
        }

        reset({
            name: role?.name ?? "",
            description: role?.description ?? "",
        });
    }, [open, role, reset]);

    const onSubmit = async (values: IRoleForm) => {
        try {
            const payload = {
                name: values.name.trim(),
                description: values.description.trim(),
            };

            if (role) {
                await updateRole({
                    id: role.id,
                    body: payload,
                }).unwrap();
            } else {
                await createRole({
                    ...payload,
                }).unwrap();
            }

            reset(ROLE_DEFAULT_VALUES);
            onClose();
        } catch (error) {
            console.error("Role save failed:", error);
        }
    };

    const handleCancel = () => {
        reset(ROLE_DEFAULT_VALUES);
        onClose();
    };

    if (!open) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 px-4 backdrop-blur-sm"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    handleCancel();
                }
            }}
        >
            <div className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-card shadow-xl">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-border px-6 py-4">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <Shield className="h-5 w-5" />
                        </div>

                        <div>
                            <h2 className="text-lg font-semibold text-foreground">
                                {isEditMode
                                    ? "Edit Role"
                                    : "Add Role"}
                            </h2>

                            <p className="text-sm text-muted-foreground">
                                {isEditMode
                                    ? "Update role information"
                                    : "Create a new system role"}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={handleCancel}
                        className="rounded-md p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                        aria-label="Close"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Form */}
                <FormProvider {...form}>
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-5 p-6"
                    >
                        <FormField<IRoleForm>
                            name="name"
                            label="Role Name"
                            placeholder="Enter role name"
                            required
                        />

                        <FormField<IRoleForm>
                            name="description"
                            label="Description"
                            placeholder="Enter role description"
                        />

                        {/* Footer */}
                        <div className="flex justify-end gap-3 border-t border-border pt-5">
                            <Button
                                type="cancel"
                                size="md"
                                onClick={handleCancel}
                            >
                                Cancel
                            </Button>

                            <Button
                                type="submit"
                                size="md"
                                loading={isCreating || isUpdating}
                                loadingText={
                                    isEditMode
                                        ? "Updating..."
                                        : "Creating..."
                                }
                            >
                                {isEditMode
                                    ? "Update Role"
                                    : "Create Role"}
                            </Button>
                        </div>
                    </form>
                </FormProvider>
            </div>
        </div>
    );
}