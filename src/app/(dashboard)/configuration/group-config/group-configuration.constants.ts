import type { IGroupConfiguration, IGroupConfigurationForm } from "./group-configuration.types";

export const getGroupConfigurationDefaultValues =
    (groupItem?: IGroupConfiguration | null): IGroupConfigurationForm => ({
        classId: groupItem?.classId ?? "",
        versionId: groupItem?.versionId ?? "",
        groupIds: groupItem?.groupIds ?? [],
    });

