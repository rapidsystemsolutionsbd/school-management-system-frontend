import type { IGroupConfigurationForm } from "./group-configuration.types";

export const getGroupConfigurationDefaultValues =
    (): IGroupConfigurationForm => ({
        classId: "",
        versionId: "",
        groupIds: [],
    });

