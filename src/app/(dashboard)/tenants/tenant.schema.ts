
import { z } from "zod";

export const tenantSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, "Tenant name is required.")
        .min(2, "Tenant name must be at least 2 characters.")
        .max(100, "Tenant name cannot exceed 100 characters."),

    subdomain: z
        .string()
        .trim()
        .min(1, "Subdomain is required.")
        .max(63, "Subdomain cannot exceed 63 characters.")
        .regex(
            /^[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?$/,
            "Enter a valid subdomain."
        ),

    adminEmail: z
        .string()
        .trim()
        .min(1, "Admin email is required.")
        .email("Enter a valid email address."),

    adminPassword: z
        .string()
        .min(8, "Password must be at least 8 characters.")
        .max(100, "Password cannot exceed 100 characters."),

    adminName: z
        .string()
        .trim()
        .min(1, "Admin name is required.")
        .min(2, "Admin name must be at least 2 characters.")
        .max(100, "Admin name cannot exceed 100 characters."),
});

export type TenantFormValues = z.infer<typeof tenantSchema>;
