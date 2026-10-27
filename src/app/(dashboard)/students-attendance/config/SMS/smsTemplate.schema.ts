import { z } from "zod";

export const smsTemplateSchema = z.object({
    title: z
        .string()
        .trim()
        .min(1, "Template title is required.")
        .max(100, "Title cannot exceed 100 characters."),

    type: z.enum(["absent", "present"], {
        message: "Please select a template type.",
    }),

    body: z
        .string()
        .trim()
        .min(1, "Template body is required.")
        .max(1000, "Template body cannot exceed 1000 characters."),
});