
"use client";

import {
    useCallback,
    useEffect,
    useState,
} from "react";

const BD_API_BASE_URL = "https://bdapis.pro.bd";

export interface LocationOption {
    id: number;
    name: string;
    bn_name?: string;
}

interface UseBangladeshLocationReturn {
    divisions: LocationOption[];
    districts: LocationOption[];
    upazilas: LocationOption[];
    unions: LocationOption[];

    loadingDivisions: boolean;
    loadingDistricts: boolean;
    loadingUpazilas: boolean;
    loadingUnions: boolean;

    loadDistricts: (divisionId: string) => Promise<void>;
    loadUpazilas: (districtId: string) => Promise<void>;
    loadUnions: (upazilaId: string) => Promise<void>;
}

/* ========================================
   SIMPLE API CACHE
======================================== */

const locationCache = new Map<
    string,
    LocationOption[]
>();

async function fetchLocations(
    endpoint: string
): Promise<LocationOption[]> {
    /* Return cached data if already loaded */
    const cached = locationCache.get(endpoint);

    if (cached) {
        return cached;
    }

    const response = await fetch(
        `${BD_API_BASE_URL}${endpoint}`
    );

    if (!response.ok) {
        throw new Error(
            `Failed to fetch ${endpoint}`
        );
    }

    const result = await response.json();

    const data: LocationOption[] =
        Array.isArray(result)
            ? result
            : result?.data ?? [];

    /* Save response in cache */
    locationCache.set(endpoint, data);

    return data;
}

export function useBangladeshLocation(): UseBangladeshLocationReturn {
    const [divisions, setDivisions] =
        useState<LocationOption[]>([]);

    const [districts, setDistricts] =
        useState<LocationOption[]>([]);

    const [upazilas, setUpazilas] =
        useState<LocationOption[]>([]);

    const [unions, setUnions] =
        useState<LocationOption[]>([]);

    const [loadingDivisions, setLoadingDivisions] =
        useState(false);

    const [loadingDistricts, setLoadingDistricts] =
        useState(false);

    const [loadingUpazilas, setLoadingUpazilas] =
        useState(false);

    const [loadingUnions, setLoadingUnions] =
        useState(false);

    /* ========================================
       LOAD DIVISIONS
    ======================================== */

    useEffect(() => {
        const loadDivisions = async () => {
            try {
                setLoadingDivisions(true);

                const data =
                    await fetchLocations(
                        "/geo/v2.0/divisions"
                    );

                setDivisions(data);
            } catch (error) {
                console.error(
                    "Failed to load divisions:",
                    error
                );

                setDivisions([]);
            } finally {
                setLoadingDivisions(false);
            }
        };

        loadDivisions();
    }, []);

    /* ========================================
       LOAD DISTRICTS
    ======================================== */

    const loadDistricts = useCallback(
        async (divisionId: string) => {
            if (!divisionId) {
                setDistricts([]);
                return;
            }

            try {
                setLoadingDistricts(true);

                const data =
                    await fetchLocations(
                        `/geo/v2.0/districts/${divisionId}`
                    );

                setDistricts(data);
            } catch (error) {
                console.error(
                    "Failed to load districts:",
                    error
                );

                setDistricts([]);
            } finally {
                setLoadingDistricts(false);
            }
        },
        []
    );

    /* ========================================
       LOAD UPAZILAS
    ======================================== */

    const loadUpazilas = useCallback(
        async (districtId: string) => {
            if (!districtId) {
                setUpazilas([]);
                return;
            }

            try {
                setLoadingUpazilas(true);

                const data =
                    await fetchLocations(
                        `/geo/v2.0/upazilas/${districtId}`
                    );

                setUpazilas(data);
            } catch (error) {
                console.error(
                    "Failed to load upazilas:",
                    error
                );

                setUpazilas([]);
            } finally {
                setLoadingUpazilas(false);
            }
        },
        []
    );

    /* ========================================
       LOAD UNIONS
    ======================================== */

    const loadUnions = useCallback(
        async (upazilaId: string) => {
            if (!upazilaId) {
                setUnions([]);
                return;
            }

            try {
                setLoadingUnions(true);

                const data =
                    await fetchLocations(
                        `/geo/v2.0/unions/${upazilaId}`
                    );

                setUnions(data);
            } catch (error) {
                console.error(
                    "Failed to load unions:",
                    error
                );

                setUnions([]);
            } finally {
                setLoadingUnions(false);
            }
        },
        []
    );

    return {
        divisions,
        districts,
        upazilas,
        unions,

        loadingDivisions,
        loadingDistricts,
        loadingUpazilas,
        loadingUnions,

        loadDistricts,
        loadUpazilas,
        loadUnions,
    };
}
