import type {
    IClassSetup,
    IClassSetupForm,
} from "./class-setup.types";

export const getClassDefaultValues = (
    classItem?: IClassSetup | null
): IClassSetupForm => ({
    className: classItem?.className ?? "",
    sl: classItem ? String(classItem.sl) : "",
    isActive: classItem?.isActive ?? true,
});