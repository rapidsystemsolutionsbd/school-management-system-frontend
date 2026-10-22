
import type { SectionSetupFormValues } from "./section-setup.schema";

export type ISectionSetupForm = SectionSetupFormValues;

export interface ISectionSetup
    extends Omit<ISectionSetupForm, "sl"> {
    id: string;
    sl: number;
    createdAt?: string;
    updatedAt?: string;
}