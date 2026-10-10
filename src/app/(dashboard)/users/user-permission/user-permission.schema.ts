import { z } from "zod";

export const userPermissionSchema = z.object({
    userId: z.string().min(1, "Please select a user."),

    permissionId: z.string().min(1, "Please select a permission."),
});

export type UserPermissionFormValues = z.infer<typeof userPermissionSchema>;
