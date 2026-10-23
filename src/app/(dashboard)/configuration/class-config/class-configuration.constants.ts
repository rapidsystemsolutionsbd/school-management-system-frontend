import type {
    IClassConfiguration,
    IClassConfigurationForm,
} from "./class-configuration.types";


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