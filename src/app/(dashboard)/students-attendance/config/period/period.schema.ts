import { z } from "zod";

export const periodConfigurationSchema = z
    .object({
        period: z.string().min(1, "Please select a period."),
        startTime: z.string().min(1, "Start time is required."),
        endTime: z.string().min(1, "End time is required."),
        sectionIds: z
            .array(z.string())
            .min(1, "Please select at least one section."),
    })
    .refine(
        (data) => data.startTime < data.endTime,
        {
            message: "End time must be later than start time.",
            path: ["endTime"],
        }
    );

export type IPeriodConfigurationForm = z.infer<
    typeof periodConfigurationSchema
>;