import type {
    IClassConfiguration,
    IClassConfigurationForm,
    ISetupOption,
} from "./class-configuration.types";

export const classOptions: ISetupOption[] = [
    { id: "class-001", name: "Class 6", isActive: true },
    { id: "class-002", name: "Class 7", isActive: true },
    { id: "class-003", name: "Class 8", isActive: true },
    { id: "class-004", name: "Class 9", isActive: true },
    { id: "class-005", name: "Class 10", isActive: true },
];

export const versionOptions: ISetupOption[] = [
    { id: "version-001", name: "Bangla Version", isActive: true },
];

export const shiftOptions: ISetupOption[] = [
    { id: "shift-001", name: "Morning", isActive: true },
    { id: "shift-002", name: "Day", isActive: true },
];

export const sectionOptions: ISetupOption[] = [
    { id: "section-001", name: "Doyel", isActive: true },
    { id: "section-002", name: "Payra", isActive: true },
    { id: "section-003", name: "Tiya", isActive: true },
    { id: "section-004", name: "Moyna", isActive: true },
];

export const getClassConfigurationDefaultValues = (
    classItem?: IClassConfiguration | null
): IClassConfigurationForm => ({
    classId: classItem?.classId ?? "",
    versionId: classItem?.versionId ?? "",
    shiftId: classItem?.shiftId ?? "",
    sectionId: classItem?.sectionId ?? "",
    roomNumber: classItem?.roomNumber ?? "",
    isActive: classItem?.isActive ?? true,
});