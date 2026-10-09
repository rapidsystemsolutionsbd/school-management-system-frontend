import { z } from "zod";

export const userSchema = z.object({
    tenantId: z.string().min(1, "Please select a tenant."),

    username: z.string().trim().min(1, "Username is required.").min(3, "Username must be at least 3 characters.").max(50, "Username cannot exceed 50 characters."),

    email: z.string().trim().min(1, "Email is required.").email("Enter a valid email address."),

    firstName: z.string().trim().min(1, "First name is required.").max(50, "First name cannot exceed 50 characters."),

    lastName: z.string().trim().min(1, "Last name is required.").max(50, "Last name cannot exceed 50 characters."),

    isActive: z.boolean(),

    password: z
        .string()
        .optional()
        .refine((value) => value === undefined || value.length >= 8, "Password must be at least 8 characters."),
});

export type UserFormValues = z.infer<typeof userSchema>;
