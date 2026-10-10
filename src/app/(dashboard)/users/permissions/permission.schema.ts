import { z } from "zod";

export const permissionSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, "Permission name is required.")
        .min(3, "Permission name must be at least 3 characters.")
        .max(100, "Permission name cannot exceed 100 characters.")
        .regex(/^[a-zA-Z][a-zA-Z0-9]*(\.[a-zA-Z][a-zA-Z0-9]*)*$/, "Use a valid format, e.g. Courses.Create."),

    description: z.string().trim().min(1, "Description is required.").max(500, "Description cannot exceed 500 characters."),
});

export type PermissionFormValues = z.infer<typeof permissionSchema>;
