import type { z } from "zod";
import { smsTemplateSchema } from "./smsTemplate.schema";


export type ISmsTemplateForm = z.infer<typeof smsTemplateSchema>;

export interface ISmsTemplate extends ISmsTemplateForm {
    id: string;
    createdAt: string;
    updatedAt?: string;
}