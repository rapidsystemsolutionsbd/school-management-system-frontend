
import { useGetAllClassesQuery } from "@/lib/api/classApi";
import { useGetAllVersionsQuery } from "@/lib/api/versionApi";
import { useGetAllShiftsQuery } from "@/lib/api/shiftApi";
import { useGetAllSectionsQuery } from "@/lib/api/sectionApi";

import type { ISetupOption } from "@/app/(dashboard)/configuration/class-config/class-configuration.types";
import { useGetAllGroupsQuery } from "@/lib/api/groupApi";
import { useGetAllAcademicYearsQuery } from "@/lib/api/academicYearApi";

export function useSetupOptions() {
    const { data: classData, isLoading: isClassesLoading } =
        useGetAllClassesQuery();

    const { data: versionData, isLoading: isVersionsLoading } =
        useGetAllVersionsQuery();

    const { data: shiftData, isLoading: isShiftsLoading } =
        useGetAllShiftsQuery();

    const { data: sectionData, isLoading: isSectionsLoading } =
        useGetAllSectionsQuery();

    const { data: groupsData, isLoading: isGroupLoading } =
        useGetAllGroupsQuery();

    const { data: academicYearsData, isLoading: isAcademicYearLoading } =
        useGetAllAcademicYearsQuery();


    const classes: ISetupOption[] = (classData ?? []).map(
        ({ id, className }) => ({
            id,
            name: className,
        })
    );

    const groups: ISetupOption[] = (groupsData ?? []).map(
        ({ id, groupName }) => ({
            id,
            name: groupName,
        })
    );

    const versions: ISetupOption[] = (versionData ?? []).map(
        ({ id, versionName }) => ({
            id,
            name: versionName,
        })
    );

    const shifts: ISetupOption[] = (shiftData ?? []).map(
        ({ id, shiftName }) => ({
            id,
            name: shiftName,
        })
    );

    const sections: ISetupOption[] = (sectionData ?? []).map(
        ({ id, sectionName }) => ({
            id,
            name: sectionName,
        })
    );

    const academicYears: ISetupOption[] = (academicYearsData ?? []).map(
        ({ id, yearName }) => ({
            id,
            name: yearName,
        })
    );

    return {
        classes,
        versions,
        shifts,
        sections,
        groups,
        academicYears,
        isLoading:
            isClassesLoading ||
            isVersionsLoading ||
            isShiftsLoading ||
            isSectionsLoading ||
            isGroupLoading ||
            isAcademicYearLoading,
    };
}
