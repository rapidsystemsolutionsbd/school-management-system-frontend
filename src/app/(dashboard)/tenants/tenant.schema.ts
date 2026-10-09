import { z } from "zod";

export const tenantSchema = z.object({
    name: z.string().trim().min(1, "Tenant name is required.").min(2, "Tenant name must be at least 2 characters.").max(100, "Tenant name cannot exceed 100 characters."),

    domain: z
        .string()
        .trim()
        .min(1, "Domain is required.")
        .max(253, "Domain cannot exceed 253 characters.")
        .regex(/^(?=.{1,253}$)(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)(?:\.(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?))+\.[a-zA-Z]{2,}$/, "Enter a valid domain, e.g. acme.edu."),

    isActive: z.boolean(),
});

export type TenantFormValues = z.infer<typeof tenantSchema>;
