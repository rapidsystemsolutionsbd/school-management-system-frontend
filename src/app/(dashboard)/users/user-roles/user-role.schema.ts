import { z } from "zod";

export const userRoleSchema = z.object({
    userId: z.string().min(1, "Please select a user."),

    roleId: z.string().min(1, "Please select a role."),
});

export type UserRoleFormValues = z.infer<typeof userRoleSchema>;
