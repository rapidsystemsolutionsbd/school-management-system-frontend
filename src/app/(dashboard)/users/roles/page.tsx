// "use client";

// import {
//     ShieldCheck,
//     X,
// } from "lucide-react";


// import { Button } from "@/components/common/buttons";
// import { cn } from "@/lib/utils";
// import { DataTable, TableColumn } from "@/components/common/tables";
// import { useState } from "react";
// import CreateRolePage from "./AddRole";

// /* =========================
//    Role Type
// ========================= */

// interface Role {
//     id: number;
//     name: string;
//     description: string;
//     users: number;
//     permissions: number;
//     isActive: boolean;
//     createdAt: string;
// }

// /* =========================
//    Demo Data
// ========================= */

// const roles: Role[] = [
//     {
//         id: 1,
//         name: "Super Admin",
//         description:
//             "Full system access and management permissions.",
//         users: 1,
//         permissions: 42,
//         isActive: true,
//         createdAt: "2026-01-10",
//     },
//     {
//         id: 2,
//         name: "Admin",
//         description:
//             "Administrative access to school management.",
//         users: 3,
//         permissions: 35,
//         isActive: true,
//         createdAt: "2026-01-15",
//     },
//     {
//         id: 3,
//         name: "Teacher",
//         description:
//             "Access to classes, attendance and academic features.",
//         users: 24,
//         permissions: 18,
//         isActive: true,
//         createdAt: "2026-02-01",
//     },
//     {
//         id: 4,
//         name: "Accountant",
//         description:
//             "Access to fees and financial management.",
//         users: 4,
//         permissions: 12,
//         isActive: true,
//         createdAt: "2026-02-05",
//     },
//     {
//         id: 5,
//         name: "Student",
//         description:
//             "Limited access to student related features.",
//         users: 350,
//         permissions: 8,
//         isActive: true,
//         createdAt: "2026-02-10",
//     },
//     {
//         id: 6,
//         name: "Parent",
//         description:
//             "Access to student information and academic results.",
//         users: 280,
//         permissions: 6,
//         isActive: false,
//         createdAt: "2026-02-12",
//     },
// ];

// /* =========================
//    Page
// ========================= */

// export default function RolesPage() {
//     /* =========================
//        Actions
//     ========================= */
//     const [openModal, setOpenModal] = useState<boolean>(false)
//     const [selectedRole, setSelectedRole] =
//         useState<Role | null>(null);

//     const [viewOpen, setViewOpen] =
//         useState(false);

//     const handleView = (role: Role) => {
//         setSelectedRole(role);
//         setViewOpen(true);
//     };

//     const handleCloseView = () => {
//         setViewOpen(false);
//         setSelectedRole(null);
//     };


//     const handleEdit = (role: Role) => {
//         console.log("Edit role:", role);
//     };

//     const handleDelete = (role: Role) => {
//         console.log("Delete role:", role);
//     };


//     /* =========================
//        Columns
//     ========================= */

//     const columns: TableColumn<Role>[] = [
//         {
//             key: "name",
//             header: "Role",
//             className: "min-w-[180px]",
//             render: (value, row) => (
//                 <div className="flex items-center gap-3">
//                     <div
//                         className="
//                             flex size-9 shrink-0
//                             items-center justify-center
//                             rounded-lg
//                             bg-primary-50
//                             text-primary
//                         "
//                     >
//                         <ShieldCheck className="size-4.5" />
//                     </div>

//                     <div className="min-w-0">
//                         <p className="truncate font-semibold text-foreground">
//                             {String(value)}
//                         </p>

//                         <p className="truncate text-xs text-muted">
//                             ID: #{row.id}
//                         </p>
//                     </div>
//                 </div>
//             ),
//         },

//         {
//             key: "description",
//             header: "Description",
//             className: "min-w-[280px] max-w-[360px]",
//             render: (value) => (
//                 <span className="line-clamp-2 text-sm text-muted">
//                     {String(value)}
//                 </span>
//             ),
//         },

//         {
//             key: "users",
//             header: "Users",
//             className: "text-center",
//             render: (value) => (
//                 <span
//                     className="
//                         inline-flex
//                         min-w-10
//                         items-center
//                         justify-center
//                         rounded-md
//                         bg-muted-background
//                         px-2.5
//                         py-1
//                         text-xs
//                         font-semibold
//                         text-foreground
//                     "
//                 >
//                     {String(value)}
//                 </span>
//             ),
//         },

//         {
//             key: "permissions",
//             header: "Permissions",
//             className: "text-center",
//             render: (value) => (
//                 <span
//                     className="
//                         inline-flex
//                         min-w-10
//                         items-center
//                         justify-center
//                         rounded-md
//                         bg-primary-50
//                         px-2.5
//                         py-1
//                         text-xs
//                         font-semibold
//                         text-primary
//                     "
//                 >
//                     {String(value)}
//                 </span>
//             ),
//         },

//         {
//             key: "isActive",
//             header: "isActive",
//             render: (value) => {
//                 const active = Boolean(value);

//                 return (
//                     <span
//                         className={cn(
//                             "inline-flex items-center gap-1.5",
//                             "rounded-full px-2.5 py-1",
//                             "text-xs font-medium",
//                             active
//                                 ? [
//                                     "bg-success/10",
//                                     "text-success",
//                                 ]
//                                 : [
//                                     "bg-danger/10",
//                                     "text-danger",
//                                 ],
//                         )}
//                     >
//                         <span
//                             className={cn(
//                                 "size-1.5 rounded-full",
//                                 active
//                                     ? "bg-success"
//                                     : "bg-danger",
//                             )}
//                         />

//                         {active
//                             ? "Active"
//                             : "Inactive"}
//                     </span>
//                 );
//             },
//         },

//         {
//             key: "createdAt",
//             header: "Created",
//             render: (value) => (
//                 <span className="text-muted">
//                     {String(value)}
//                 </span>
//             ),
//         },
//     ];

//     return (
//         <div className="space-y-6">
//             {/* =========================
//                 Page Header
//             ========================= */}

//             <div
//                 className="
//                     flex flex-col
//                     gap-4
//                     sm:flex-row
//                     sm:items-center
//                     sm:justify-between
//                 "
//             >
//                 <div>
//                     <div className="flex items-center gap-2">
//                         <h1
//                             className="
//                                 text-2xl
//                                 font-bold
//                                 tracking-tight
//                                 text-foreground
//                             "
//                         >
//                             Roles & Permissions
//                         </h1>
//                     </div>

//                     <p className="mt-1 text-sm text-muted">
//                         Manage system roles and their
//                         permissions.
//                     </p>
//                 </div>

//                 <Button
//                     type="submit"
//                     size="md"
//                     onClick={() =>
//                         setOpenModal(true)
//                     }
//                 >
//                     Add Role
//                 </Button>
//             </div>

//             {/* =========================
//                 Summary
//             ========================= */}

//             <div
//                 className="
//                     grid
//                     grid-cols-1
//                     gap-4
//                     sm:grid-cols-3
//                 "
//             >
//                 <div
//                     className="
//                         rounded-xl
//                         border border-border
//                         bg-card
//                         p-4
//                     "
//                 >
//                     <p className="text-sm text-muted">
//                         Total Roles
//                     </p>

//                     <p className="mt-1 text-2xl font-bold text-foreground">
//                         {roles.length}
//                     </p>
//                 </div>

//                 <div
//                     className="
//                         rounded-xl
//                         border border-border
//                         bg-card
//                         p-4
//                     "
//                 >
//                     <p className="text-sm text-muted">
//                         Active Roles
//                     </p>

//                     <p className="mt-1 text-2xl font-bold text-success">
//                         {
//                             roles.filter(
//                                 (role) =>
//                                     role.isActive,
//                             ).length
//                         }
//                     </p>
//                 </div>

//                 <div
//                     className="
//                         rounded-xl
//                         border border-border
//                         bg-card
//                         p-4
//                     "
//                 >
//                     <p className="text-sm text-muted">
//                         Total Users
//                     </p>

//                     <p className="mt-1 text-2xl font-bold text-primary">
//                         {roles.reduce(
//                             (total, role) =>
//                                 total + role.users,
//                             0,
//                         )}
//                     </p>
//                 </div>
//             </div>

//             {/* =========================
//                 Roles Table
//             ========================= */}

//             <DataTable<Role>
//                 data={roles}
//                 columns={columns}
//                 rowKey="id"
//                 emptyMessage="No roles found."
//                 pagination={{
//                     mode: "client",
//                     pageSize: 10,
//                 }}
//                 actions={{
//                     view: handleView,
//                     edit: handleEdit,
//                     delete: handleDelete,
//                 }}
//             />
//             {viewOpen && selectedRole && (
//                 <div
//                     className="
//             fixed inset-0 z-[100]
//             flex items-center justify-center
//             bg-foreground/40
//             p-4
//             backdrop-blur-sm
//         "
//                     onMouseDown={handleCloseView}
//                 >
//                     <div
//                         role="dialog"
//                         aria-modal="true"
//                         aria-labelledby="role-view-title"
//                         className="
//                 w-full max-w-lg
//                 overflow-hidden
//                 rounded-2xl
//                 border border-border
//                 bg-card
//                 shadow-2xl
//             "
//                         onMouseDown={(event) =>
//                             event.stopPropagation()
//                         }
//                     >
//                         {/* =========================
//                 Header
//             ========================= */}

//                         <div
//                             className="
//                     flex items-center justify-between
//                     border-b border-border
//                     px-5 py-4
//                 "
//                         >
//                             <div className="flex items-center gap-3">
//                                 <div
//                                     className="
//                             flex size-10
//                             items-center justify-center
//                             rounded-xl
//                             bg-primary-50
//                             text-primary
//                         "
//                                 >
//                                     <ShieldCheck className="size-5" />
//                                 </div>

//                                 <div>
//                                     <h2
//                                         id="role-view-title"
//                                         className="
//                                 text-lg
//                                 font-semibold
//                                 text-foreground
//                             "
//                                     >
//                                         Role Details
//                                     </h2>

//                                     <p className="text-xs text-muted">
//                                         View role information
//                                     </p>
//                                 </div>
//                             </div>

//                             <button
//                                 type="button"
//                                 onClick={handleCloseView}
//                                 aria-label="Close"
//                                 className="
//                         inline-flex size-9
//                         items-center justify-center
//                         rounded-lg
//                         text-muted
//                         transition-colors
//                         hover:bg-muted-background
//                         hover:text-foreground
//                         cursor-pointer
//                     "
//                             >
//                                 <X className="size-5" />
//                             </button>
//                         </div>

//                         {/* =========================
//                 Content
//             ========================= */}

//                         <div className="space-y-5 p-5">
//                             {/* Role */}

//                             <div
//                                 className="
//                         flex items-center gap-4
//                         rounded-xl
//                         border border-border
//                         bg-muted-background/40
//                         p-4
//                     "
//                             >
//                                 <div
//                                     className="
//                             flex size-12 shrink-0
//                             items-center justify-center
//                             rounded-xl
//                             bg-primary
//                             text-primary-foreground
//                         "
//                                 >
//                                     <ShieldCheck className="size-6" />
//                                 </div>

//                                 <div className="min-w-0">
//                                     <p className="text-xs text-muted">
//                                         Role
//                                     </p>

//                                     <h3
//                                         className="
//                                 truncate
//                                 text-base
//                                 font-semibold
//                                 text-foreground
//                             "
//                                     >
//                                         {selectedRole.name}
//                                     </h3>
//                                 </div>
//                             </div>

//                             {/* Description */}

//                             <div>
//                                 <p className="mb-1 text-xs font-medium text-muted">
//                                     Description
//                                 </p>

//                                 <p className="text-sm text-foreground">
//                                     {selectedRole.description}
//                                 </p>
//                             </div>

//                             {/* Stats */}

//                             <div
//                                 className="
//                         grid grid-cols-2
//                         gap-3
//                     "
//                             >
//                                 <div
//                                     className="
//                             rounded-xl
//                             border border-border
//                             p-4
//                         "
//                                 >
//                                     <p className="text-xs text-muted">
//                                         Total Users
//                                     </p>

//                                     <p className="mt-1 text-xl font-bold text-foreground">
//                                         {selectedRole.users}
//                                     </p>
//                                 </div>

//                                 <div
//                                     className="
//                             rounded-xl
//                             border border-border
//                             p-4
//                         "
//                                 >
//                                     <p className="text-xs text-muted">
//                                         Permissions
//                                     </p>

//                                     <p className="mt-1 text-xl font-bold text-primary">
//                                         {selectedRole.permissions}
//                                     </p>
//                                 </div>
//                             </div>

//                             {/* Details */}

//                             <div
//                                 className="
//                         divide-y divide-border
//                         rounded-xl
//                         border border-border
//                     "
//                             >
//                                 <div
//                                     className="
//                             flex items-center
//                             justify-between
//                             px-4 py-3
//                         "
//                                 >
//                                     <span className="text-sm text-muted">
//                                         Status
//                                     </span>

//                                     <span
//                                         className={cn(
//                                             "inline-flex items-center gap-1.5",
//                                             "rounded-full px-2.5 py-1",
//                                             "text-xs font-medium",
//                                             selectedRole.isActive
//                                                 ? [
//                                                     "bg-success/10",
//                                                     "text-success",
//                                                 ]
//                                                 : [
//                                                     "bg-danger/10",
//                                                     "text-danger",
//                                                 ],
//                                         )}
//                                     >
//                                         <span
//                                             className={cn(
//                                                 "size-1.5 rounded-full",
//                                                 selectedRole.isActive
//                                                     ? "bg-success"
//                                                     : "bg-danger",
//                                             )}
//                                         />

//                                         {selectedRole.isActive
//                                             ? "Active"
//                                             : "Inactive"}
//                                     </span>
//                                 </div>

//                                 <div
//                                     className="
//                             flex items-center
//                             justify-between
//                             px-4 py-3
//                         "
//                                 >
//                                     <span className="text-sm text-muted">
//                                         Role ID
//                                     </span>

//                                     <span className="text-sm font-medium text-foreground">
//                                         #{selectedRole.id}
//                                     </span>
//                                 </div>

//                                 <div
//                                     className="
//                             flex items-center
//                             justify-between
//                             px-4 py-3
//                         "
//                                 >
//                                     <span className="text-sm text-muted">
//                                         Created
//                                     </span>

//                                     <span className="text-sm font-medium text-foreground">
//                                         {selectedRole.createdAt}
//                                     </span>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* =========================
//                 Footer
//             ========================= */}

//                         <div
//                             className="
//                     flex justify-end
//                     border-t border-border
//                     bg-muted-background/30
//                     px-5 py-4
//                 "
//                         >
//                             <Button
//                                 type="cancel"
//                                 size="sm"
//                                 onClick={handleCloseView}
//                             >
//                                 Close
//                             </Button>
//                         </div>
//                     </div>
//                 </div>
//             )}
//             {
//                 openModal && <CreateRolePage
//                     open={openModal}
//                     onClose={() => setOpenModal(false)}
//                 />
//             }
//         </div>
//     );
// }
"use client";

import {
    ShieldCheck,
    Users,
    Globe,
} from "lucide-react";

import { useState } from "react";

import { Button } from "@/components/common/buttons";
import {
    DataTable,
    TableColumn,
} from "@/components/common/tables";

import { cn } from "@/lib/utils";

import AddRole from "./AddRole";

import type {
    IRole,
    IRoleForm,
} from "./role.types";

const roles: IRole[] = [
    {
        id: "role-001",
        tenantId: "tenant-001",
        name: "Instructor",
        description: "Role for course instructors.",
        createdAt: "2026-09-27T12:34:56Z",
    },
    {
        id: "role-002",
        tenantId: "tenant-001",
        name: "Lead Instructor",
        description: "Lead instructor with additional responsibilities.",
        createdAt: "2026-09-28T09:15:00Z",
    },
    {
        id: "role-003",
        tenantId: null,
        name: "SystemAdmin",
        description: "Built-in system administrator role.",
        createdAt: "2026-09-28T10:30:00Z",
    },
    {
        id: "role-004",
        tenantId: "tenant-001",
        name: "Teacher",
        description: "Role for school teachers.",
        createdAt: "2026-09-29T08:20:00Z",
    },
    {
        id: "role-005",
        tenantId: "tenant-001",
        name: "Student",
        description: "Role for students.",
        createdAt: "2026-09-29T09:10:00Z",
    },
    {
        id: "role-006",
        tenantId: "tenant-001",
        name: "Accountant",
        description: "Role for managing school accounts.",
        createdAt: "2026-09-30T11:45:00Z",
    },
    {
        id: "role-007",
        tenantId: "tenant-001",
        name: "Receptionist",
        description: "Role for reception and front desk.",
        createdAt: "2026-09-30T14:20:00Z",
    },
    {
        id: "role-008",
        tenantId: null,
        name: "SuperAdmin",
        description: "Full system administrator access.",
        createdAt: "2026-10-01T08:00:00Z",
    },
];

export default function RolesPage() {
    const [openModal, setOpenModal] = useState(false);

    const [selectedRole, setSelectedRole] =
        useState<IRole | null>(null);

    const handleCreate = () => {
        setSelectedRole(null);
        setOpenModal(true);
    };

    const handleEdit = (role: IRole) => {
        setSelectedRole(role);
        setOpenModal(true);
    };

    const handleView = (role: IRole) => {
        console.log("View role:", role);
    };

    const handleDelete = (role: IRole) => {
        console.log("Delete role:", role);

        /*
         * DELETE /api/roles/{id}
         *
         * RTK Query will be added here.
         */
    };

    const columns: TableColumn<IRole>[] = [
        {
            key: "name",
            header: "Role",
            className: "min-w-[220px]",
            render: (value, row) => (
                <div className="flex items-center gap-3">
                    <div
                        className="
                            flex size-10 shrink-0
                            items-center justify-center
                            rounded-xl
                            bg-primary-50
                            text-primary
                        "
                    >
                        <ShieldCheck className="size-5" />
                    </div>

                    <div className="min-w-0">
                        <p
                            className="
                                truncate
                                font-semibold
                                text-foreground
                            "
                        >
                            {String(value)}
                        </p>

                        <p
                            className="
                                truncate
                                text-xs
                                text-muted
                            "
                        >
                            ID: {row.id}
                        </p>
                    </div>
                </div>
            ),
        },

        {
            key: "description",
            header: "Description",
            className: "min-w-[300px]",
            render: (value) => (
                <span className="text-sm text-foreground">
                    {String(value) || "—"}
                </span>
            ),
        },

        {
            key: "createdAt",
            header: "Created",
            render: (value) => (
                <span className="text-sm text-muted">
                    {value
                        ? new Date(
                            String(value),
                        ).toLocaleDateString()
                        : "—"}
                </span>
            ),
        },
    ];

    const systemRoles = roles.filter(
        (role) => role.tenantId === null,
    ).length;

    const tenantRoles = roles.filter(
        (role) => role.tenantId !== null,
    ).length;

    return (
        <div className="space-y-6">
            {/* Header */}

            <div
                className="
                    flex flex-col
                    gap-4
                    sm:flex-row
                    sm:items-center
                    sm:justify-between
                "
            >
                <div>
                    <h1
                        className="
                            text-2xl
                            font-bold
                            tracking-tight
                            text-foreground
                        "
                    >
                        Roles
                    </h1>

                    <p className="mt-1 text-sm text-muted">
                        Manage roles and access configurations.
                    </p>
                </div>

                <Button
                    type="submit"
                    size="md"
                    onClick={handleCreate}
                >
                    Add Role
                </Button>
            </div>

            {/* Summary */}

            <div
                className="
                    grid
                    grid-cols-1
                    gap-4
                    sm:grid-cols-3
                "
            >
                {/* Total Roles */}

                <div
                    className="
                        rounded-xl
                        border border-border
                        bg-card
                        p-4
                    "
                >
                    <div className="flex items-center gap-3">
                        <div
                            className="
                                flex size-10
                                items-center justify-center
                                rounded-lg
                                bg-primary-50
                                text-primary
                            "
                        >
                            <ShieldCheck className="size-5" />
                        </div>

                        <div>
                            <p className="text-sm text-muted">
                                Total Roles
                            </p>

                            <p className="mt-1 text-2xl font-bold text-foreground">
                                {roles.length}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Tenant Roles */}

                <div
                    className="
                        rounded-xl
                        border border-border
                        bg-card
                        p-4
                    "
                >
                    <div className="flex items-center gap-3">
                        <div
                            className="
                                flex size-10
                                items-center justify-center
                                rounded-lg
                                bg-success/10
                                text-success
                            "
                        >
                            <Users className="size-5" />
                        </div>

                        <div>
                            <p className="text-sm text-muted">
                                Tenant Roles
                            </p>

                            <p className="mt-1 text-2xl font-bold text-success">
                                {tenantRoles}
                            </p>
                        </div>
                    </div>
                </div>

                {/* System Roles */}

                <div
                    className="
                        rounded-xl
                        border border-border
                        bg-card
                        p-4
                    "
                >
                    <div className="flex items-center gap-3">
                        <div
                            className="
                                flex size-10
                                items-center justify-center
                                rounded-lg
                                bg-primary-50
                                text-primary
                            "
                        >
                            <Globe className="size-5" />
                        </div>

                        <div>
                            <p className="text-sm text-muted">
                                System Roles
                            </p>

                            <p className="mt-1 text-2xl font-bold text-primary">
                                {systemRoles}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Table */}

            <DataTable<IRole>
                data={roles}
                columns={columns}
                rowKey="id"
                emptyMessage="No roles found."
                pagination={{
                    mode: "client",
                    pageSize: 10,
                }}
                actions={{
                    view: handleView,
                    edit: handleEdit,
                    delete: handleDelete,
                }}
            />

            {/* Create / Edit Modal */}

            <AddRole
                open={openModal}
                onClose={() => {
                    setOpenModal(false);
                    setSelectedRole(null);
                }}
                role={selectedRole}
            />
        </div>
    );
}