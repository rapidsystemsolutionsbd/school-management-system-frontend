
"use client";

import { useEffect, useMemo } from "react";
import {
    useFormContext,
    useWatch,
} from "react-hook-form";

import {
    FormField,
    FormSelect,
    FormCheckbox,
} from "@/components/form";

import {
    useBangladeshLocation,
} from "@/hooks/useBangladeshLocation";

import type {
    StudentAdmissionFormValues,
} from "@/features/students/student.types";

export default function AddressInfo() {
    const {
        control,
        setValue,
    } = useFormContext<StudentAdmissionFormValues>();

    /* ========================================
       PRESENT LOCATION
    ======================================== */

    const presentLocation =
        useBangladeshLocation();

    /* ========================================
       PERMANENT LOCATION
    ======================================== */

    const permanentLocation =
        useBangladeshLocation();

    /* ========================================
       WATCH PRESENT ADDRESS
    ======================================== */

    const presentDivision = useWatch({
        control,
        name: "presentDivision",
    });

    const presentDistrict = useWatch({
        control,
        name: "presentDistrict",
    });

    const presentUpazila = useWatch({
        control,
        name: "presentUpazila",
    });

    const presentUnion = useWatch({
        control,
        name: "presentUnion",
    });

    const presentPostOffice = useWatch({
        control,
        name: "presentPostOffice",
    });

    const presentVillageRoad = useWatch({
        control,
        name: "presentVillageRoad",
    });

    const presentHouseNo = useWatch({
        control,
        name: "presentHouseNo",
    });

    /* ========================================
       WATCH PERMANENT ADDRESS
    ======================================== */

    const permanentDivision = useWatch({
        control,
        name: "permanentDivision",
    });

    const permanentDistrict = useWatch({
        control,
        name: "permanentDistrict",
    });

    const permanentUpazila = useWatch({
        control,
        name: "permanentUpazila",
    });

    const permanentUnion = useWatch({
        control,
        name: "permanentUnion",
    });

    /* ========================================
       SAME AS PRESENT
    ======================================== */

    const sameAsPresentAddress = useWatch({
        control,
        name: "sameAsPresentAddress",
    });

    /* ========================================
       PRESENT → LOAD DISTRICTS
    ======================================== */

    useEffect(() => {
        if (!presentDivision) {
            setValue("presentDistrict", "");
            setValue("presentUpazila", "");
            setValue("presentUnion", "");
            return;
        }

        presentLocation.loadDistricts(
            presentDivision
        );
    }, [
        presentDivision,
        presentLocation.loadDistricts,
        setValue,
    ]);

    /* ========================================
       PRESENT → LOAD UPAZILAS
    ======================================== */

    useEffect(() => {
        if (!presentDistrict) {
            setValue("presentUpazila", "");
            setValue("presentUnion", "");
            return;
        }

        presentLocation.loadUpazilas(
            presentDistrict
        );
    }, [
        presentDistrict,
        presentLocation.loadUpazilas,
        setValue,
    ]);

    /* ========================================
       PRESENT → LOAD UNIONS
    ======================================== */

    useEffect(() => {
        if (!presentUpazila) {
            setValue("presentUnion", "");
            return;
        }

        presentLocation.loadUnions(
            presentUpazila
        );
    }, [
        presentUpazila,
        presentLocation.loadUnions,
        setValue,
    ]);

    /* ========================================
       PERMANENT → LOAD DISTRICTS
    ======================================== */

    useEffect(() => {
        if (!permanentDivision) {
            setValue("permanentDistrict", "");
            setValue("permanentUpazila", "");
            setValue("permanentUnion", "");
            return;
        }

        permanentLocation.loadDistricts(
            permanentDivision
        );
    }, [
        permanentDivision,
        permanentLocation.loadDistricts,
        setValue,
    ]);

    /* ========================================
       PERMANENT → LOAD UPAZILAS
    ======================================== */

    useEffect(() => {
        if (!permanentDistrict) {
            setValue("permanentUpazila", "");
            setValue("permanentUnion", "");
            return;
        }

        permanentLocation.loadUpazilas(
            permanentDistrict
        );
    }, [
        permanentDistrict,
        permanentLocation.loadUpazilas,
        setValue,
    ]);

    /* ========================================
       PERMANENT → LOAD UNIONS
    ======================================== */

    useEffect(() => {
        if (!permanentUpazila) {
            setValue("permanentUnion", "");
            return;
        }

        permanentLocation.loadUnions(
            permanentUpazila
        );
    }, [
        permanentUpazila,
        permanentLocation.loadUnions,
        setValue,
    ]);

    /* ========================================
       SAME AS PRESENT
       PRESENT → PERMANENT

       This relation exists ONLY while
       checkbox is checked.
    ======================================== */

    useEffect(() => {
        if (!sameAsPresentAddress) {
            return;
        }

        setValue(
            "permanentDivision",
            presentDivision || ""
        );

        setValue(
            "permanentDistrict",
            presentDistrict || ""
        );

        setValue(
            "permanentUpazila",
            presentUpazila || ""
        );

        setValue(
            "permanentUnion",
            presentUnion || ""
        );

        setValue(
            "permanentPostOffice",
            presentPostOffice || ""
        );

        setValue(
            "permanentVillageRoad",
            presentVillageRoad || ""
        );

        setValue(
            "permanentHouseNo",
            presentHouseNo || ""
        );
    }, [
        sameAsPresentAddress,

        presentDivision,
        presentDistrict,
        presentUpazila,
        presentUnion,
        presentPostOffice,
        presentVillageRoad,
        presentHouseNo,

        setValue,
    ]);

    /* ========================================
       OPTIONS
    ======================================== */

    const presentDivisionOptions =
        useMemo(
            () =>
                presentLocation.divisions.map(
                    (item) => ({
                        label: item.name,
                        value: String(item.id),
                    })
                ),
            [presentLocation.divisions]
        );

    const presentDistrictOptions =
        useMemo(
            () =>
                presentLocation.districts.map(
                    (item) => ({
                        label: item.name,
                        value: String(item.id),
                    })
                ),
            [presentLocation.districts]
        );

    const presentUpazilaOptions =
        useMemo(
            () =>
                presentLocation.upazilas.map(
                    (item) => ({
                        label: item.name,
                        value: String(item.id),
                    })
                ),
            [presentLocation.upazilas]
        );

    const presentUnionOptions =
        useMemo(
            () =>
                presentLocation.unions.map(
                    (item) => ({
                        label: item.name,
                        value: String(item.id),
                    })
                ),
            [presentLocation.unions]
        );

    const permanentDivisionOptions =
        useMemo(
            () =>
                permanentLocation.divisions.map(
                    (item) => ({
                        label: item.name,
                        value: String(item.id),
                    })
                ),
            [permanentLocation.divisions]
        );

    const permanentDistrictOptions =
        useMemo(
            () =>
                permanentLocation.districts.map(
                    (item) => ({
                        label: item.name,
                        value: String(item.id),
                    })
                ),
            [permanentLocation.districts]
        );

    const permanentUpazilaOptions =
        useMemo(
            () =>
                permanentLocation.upazilas.map(
                    (item) => ({
                        label: item.name,
                        value: String(item.id),
                    })
                ),
            [permanentLocation.upazilas]
        );

    const permanentUnionOptions =
        useMemo(
            () =>
                permanentLocation.unions.map(
                    (item) => ({
                        label: item.name,
                        value: String(item.id),
                    })
                ),
            [permanentLocation.unions]
        );

    return (
        <div className="space-y-8">

            {/* ========================================
                PRESENT ADDRESS
            ======================================== */}

            <section className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">
                    Present Address
                </h3>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">

                    <FormSelect
                        name="presentDivision"
                        label="Division"
                        options={presentDivisionOptions}
                        required
                        disabled={
                            presentLocation.loadingDivisions
                        }
                    />

                    <FormSelect
                        name="presentDistrict"
                        label="District"
                        options={presentDistrictOptions}
                        required
                        disabled={
                            !presentDivision ||
                            presentLocation.loadingDistricts
                        }
                    />

                    <FormSelect
                        name="presentUpazila"
                        label="Upazila"
                        options={presentUpazilaOptions}
                        required
                        disabled={
                            !presentDistrict ||
                            presentLocation.loadingUpazilas
                        }
                    />

                    <FormSelect
                        name="presentUnion"
                        label="Union"
                        options={presentUnionOptions}
                        required
                        disabled={
                            !presentUpazila ||
                            presentLocation.loadingUnions
                        }
                    />

                    <FormField
                        name="presentPostOffice"
                        label="Post Office"
                        required
                    />

                    <FormField
                        name="presentVillageRoad"
                        label="Village / Road"
                        required
                    />

                    <FormField
                        name="presentHouseNo"
                        label="House No."
                    />

                </div>
            </section>

            {/* ========================================
                SAME AS PRESENT
            ======================================== */}

            <div>
                <FormCheckbox
                    name="sameAsPresentAddress"
                    label="Permanent Address Same as Present Address"
                />
            </div>

            {/* ========================================
                PERMANENT ADDRESS
            ======================================== */}

            <section className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">
                    Permanent Address
                </h3>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">

                    <FormSelect
                        name="permanentDivision"
                        label="Division"
                        options={
                            permanentDivisionOptions
                        }
                        required
                        disabled={
                            sameAsPresentAddress ||
                            permanentLocation.loadingDivisions
                        }
                    />

                    <FormSelect
                        name="permanentDistrict"
                        label="District"
                        options={
                            permanentDistrictOptions
                        }
                        required
                        disabled={
                            sameAsPresentAddress ||
                            !permanentDivision ||
                            permanentLocation.loadingDistricts
                        }
                    />

                    <FormSelect
                        name="permanentUpazila"
                        label="Upazila"
                        options={
                            permanentUpazilaOptions
                        }
                        required
                        disabled={
                            sameAsPresentAddress ||
                            !permanentDistrict ||
                            permanentLocation.loadingUpazilas
                        }
                    />

                    <FormSelect
                        name="permanentUnion"
                        label="Union"
                        options={
                            permanentUnionOptions
                        }
                        required
                        disabled={
                            sameAsPresentAddress ||
                            !permanentUpazila ||
                            permanentLocation.loadingUnions
                        }
                    />

                    <FormField
                        name="permanentPostOffice"
                        label="Post Office"
                        required
                        disabled={
                            sameAsPresentAddress
                        }
                    />

                    <FormField
                        name="permanentVillageRoad"
                        label="Village / Road"
                        required
                        disabled={
                            sameAsPresentAddress
                        }
                    />

                    <FormField
                        name="permanentHouseNo"
                        label="House No."
                        disabled={
                            sameAsPresentAddress
                        }
                    />

                </div>
            </section>

        </div>
    );
}
