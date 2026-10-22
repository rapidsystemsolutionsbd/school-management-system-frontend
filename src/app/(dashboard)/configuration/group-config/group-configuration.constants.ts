import type { IGroupOption } from "./group-configuration.types";
import type { IGroupConfigurationForm } from "./group-configuration.types";
import type { ISetupOption } from "../class-config/class-configuration.types";

export const getGroupConfigurationDefaultValues =
    (): IGroupConfigurationForm => ({
        classId: "",
        versionId: "",
        groupIds: [],
    });

export const classOptions: ISetupOption[] = [
    { id: "class-001", name: "Class 6", isActive: true },
    { id: "class-002", name: "Class 7", isActive: true },
    { id: "class-003", name: "Class 8", isActive: true },
    { id: "class-004", name: "Class 9", isActive: true },
    { id: "class-005", name: "Class 10", isActive: true },
];

export const versionOptions: ISetupOption[] = [
    { id: "version-001", name: "Bangla Version", isActive: true },
    { id: "version-002", name: "English Version", isActive: true },
];

export const groupOptions: IGroupOption[] = [
    { id: "group-001", name: "Science" },
    { id: "group-002", name: "Humanities" },
    { id: "group-003", name: "Business Studies" },
];