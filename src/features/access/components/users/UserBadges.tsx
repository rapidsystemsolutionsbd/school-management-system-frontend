import { Ban, CheckCircle2, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/common/ui/Badge";
import type { IAccessUser, IRoleRef } from "../../access.types";

export function StatusBadges({ user }: { user: IAccessUser }) {
    return (
        <span className="flex flex-wrap gap-1.5">
            <Badge tone={user.isActive ? "success" : "danger"}>
                {user.isActive ? <CheckCircle2 aria-hidden="true" className="size-3.5" /> : <Ban aria-hidden="true" className="size-3.5" />}
                {user.isActive ? "Active" : "Blocked"}
            </Badge>
            {user.isSchoolAdmin && (
                <Badge tone="warning">
                    <ShieldCheck aria-hidden="true" className="size-3.5" />
                    School Admin
                </Badge>
            )}
        </span>
    );
}

export function RoleChips({ roles }: { roles: IRoleRef[] }) {
    if (!roles.length) return <span className="text-muted text-sm">No role</span>;

    return (
        <span className="flex flex-wrap gap-1.5">
            {roles.map((role) => (
                <Badge key={role.id} tone="primary">
                    {role.name}
                </Badge>
            ))}
        </span>
    );
}
