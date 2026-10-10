import { z } from "zod";

export const roleSchema = z.object({
    name: z.string().trim().min(1, "Role name is required.").min(2, "Role name must be at least 2 characters.").max(50, "Role name cannot exceed 50 characters."),

    description: z.string().trim().max(500, "Description cannot exceed 500 characters."),
});

export type RoleFormValues = z.infer<typeof roleSchema>;
