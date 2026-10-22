import type { ISectionSetup, ISectionSetupForm } from "./section-setup.types";

export const getSectionDefaultValues = (
    sectionItem?: ISectionSetup | null
): ISectionSetupForm => ({
    sl: sectionItem ? String(sectionItem.sl) : "",
    sectionName: sectionItem?.sectionName ?? "",
    isActive: sectionItem?.isActive ?? true,
});