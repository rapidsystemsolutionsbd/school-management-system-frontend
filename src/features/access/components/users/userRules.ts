import { useGetAccessUsersQuery } from "@/lib/api/accessApi";
import { ACCESS_CODES } from "../../access.codes";
import type { IAccessUser } from "../../access.types";
import { useAccess } from "../../useAccess";

/** Why the signed-in user may not do something to another user. The server checks the same rules. */
export function useUserRules() {
    const access = useAccess();
    // Only known when all active users fit in one page; otherwise the server's refusal is shown.
    const { data } = useGetAccessUsersQuery({ page: 1, pageSize: 200, isActive: true }, { skip: !access.can(ACCESS_CODES.viewUsers) });

    // A super admin's list holds every school's users, so admins are counted per school.
    const admins = data && data.pagination.totalCount <= data.items.length ? data.items.filter((user) => user.isSchoolAdmin) : [];
    const isLastAdmin = (user: IAccessUser) => {
        const sameSchool = admins.filter((admin) => admin.tenantId === user.tenantId);
        return sameSchool.length === 1 && sameSchool[0].id === user.id;
    };

    const manage = (user: IAccessUser) => (!access.hasFullAccess && user.id !== access.userId && user.isSchoolAdmin ? "Only a school admin can manage this user." : undefined);

    const lastAdmin = (user: IAccessUser) => (isLastAdmin(user) ? "This is the only active school admin." : undefined);

    return {
        access,
        manage,
        lastAdmin,
        block: (user: IAccessUser) => (!user.isActive ? manage(user) : user.id === access.userId ? "You cannot block yourself." : (lastAdmin(user) ?? manage(user))),
        remove: (user: IAccessUser) => (user.id === access.userId ? "You cannot delete yourself." : (lastAdmin(user) ?? manage(user))),
        ownAccess: (user: IAccessUser) => (!access.hasFullAccess && user.id === access.userId ? "You cannot change your own roles or permissions." : manage(user)),
    };
}
