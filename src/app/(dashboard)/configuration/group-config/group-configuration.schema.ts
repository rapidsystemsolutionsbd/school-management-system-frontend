
import { z } from "zod";

export const groupConfigurationSchema = z.object({
    classId: z.string().min(1, "Please select a class."),
    versionId: z.string().min(1, "Please select a version."),
    groupIds: z
        .array(z.string())
        .min(1, "Please select at least one group."),
});

export type GroupConfigurationFormValues = z.infer<
    typeof groupConfigurationSchema
>;
