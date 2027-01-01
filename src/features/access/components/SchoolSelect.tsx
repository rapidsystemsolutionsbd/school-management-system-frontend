"use client";

import { FormProvider, useForm } from "react-hook-form";

import { FormSelect } from "@/components/form";
import { getApiErrorText } from "@/lib/ApiErrorHandle";
import { useGetAllTenantsQuery } from "@/lib/api/tenantApi";
import { useSchoolScope } from "../useSchoolScope";

/** The schools a super admin can choose. Empty for everyone else. */
export function useSchools() {
    const { isSuperAdmin, platformTenantId } = useSchoolScope();
    const { data, error } = useGetAllTenantsQuery(undefined, { skip: !isSuperAdmin });

    // The platform's own record is the "Platform" choice.
    const schools = (data?.items ?? []).filter((school) => school.id !== platformTenantId).map((school) => ({ id: String(school.id), name: school.name }));

    return { schools, error };
}

/** The school dropdown of the Users and Roles screens. Renders nothing unless the user is a super admin. */
export function SchoolSelect() {
    const { isSuperAdmin, tenantId, setSchool } = useSchoolScope();
    const { schools, error } = useSchools();
    const form = useForm<{ school: string }>({ values: { school: tenantId ?? "" } });

    if (!isSuperAdmin) return null;

    return (
        <FormProvider {...form}>
            <div className="max-w-sm">
                <FormSelect<{ school: string }>
                    name="school"
                    label="School"
                    placeholder="Platform"
                    options={schools}
                    autoSelectSingle={false}
                    value={tenantId ?? ""}
                    onChange={(event) => setSchool(event.target.value)}
                />
                {error && <p className="text-danger mt-1 text-sm">{getApiErrorText(error)}</p>}
            </div>
        </FormProvider>
    );
}
