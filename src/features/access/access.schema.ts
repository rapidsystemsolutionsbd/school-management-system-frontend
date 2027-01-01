import { z } from "zod";

export const passwordSchema = z.string().min(8, "Use at least 8 characters.").max(100, "Use at most 100 characters.");

const fullName = z.string().trim().min(1, "Enter the full name.").max(200, "Use at most 200 characters.");

export const userSchema = (isEdit: boolean) =>
    z.object({
        email: isEdit ? z.string() : z.string().trim().min(1, "Enter the email.").max(256, "Use at most 256 characters.").pipe(z.email("Enter a valid email.")),
        fullName,
        password: isEdit ? z.string() : passwordSchema,
        roleIds: z.array(z.string()),
        isActive: z.boolean(),
        isSchoolAdmin: z.boolean(),
    });

export const resetPasswordSchema = z.object({ newPassword: passwordSchema });

export const myPasswordSchema = z
    .object({
        currentPassword: z.string().min(1, "Enter your current password."),
        newPassword: passwordSchema,
        confirmPassword: z.string(),
    })
    .refine((values) => values.newPassword === values.confirmPassword, { path: ["confirmPassword"], message: "The passwords don't match." });

export const roleDetailsSchema = z.object({
    name: z.string().trim().min(1, "Enter a role name.").max(100, "Use at most 100 characters."),
    description: z.string().max(500, "Use at most 500 characters."),
});

const code = z
    .string()
    .min(1, "Required.")
    .max(50, "Use at most 50 characters.")
    .regex(/^[A-Za-z][A-Za-z0-9]*$/, "Letters and digits only, starting with a letter.");

export const customPermissionSchema = z.object({
    module: code,
    feature: code,
    action: code,
    description: z.string().max(500, "Use at most 500 characters."),
});
