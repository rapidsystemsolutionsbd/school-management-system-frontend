// import { getSubdomain } from "@/utils/utils";
// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
// const API_URL = process.env.NEXT_PUBLIC_API_URL;

// export const baseApi = createApi({
//     reducerPath: "api",

//     baseQuery: fetchBaseQuery({
//         baseUrl: API_URL,
//         headers: { "Content-Type": "application/json" },
//         credentials: "include",
//         prepareHeaders: (headers) => {
//             const subDomain = getSubdomain();


//             if (subDomain) {
//                 headers.set("X-Tenant", subDomain);
//             }

//             return headers;
//         },
//         // prepareHeaders: (headers) => {
//         //     if (typeof window !== "undefined") {
//         //         const token =
//         //             localStorage.getItem("accessToken") ||
//         //             sessionStorage.getItem("accessToken");

//         //         if (token) {
//         //             headers.set(
//         //                 "Authorization",
//         //                 `Bearer ${token}`
//         //             );
//         //         }
//         //     }

//         //     return headers;
//         // },
//     }),

//     endpoints: () => ({}),

//     tagTypes: [
//         "Auth",
//         "Student",
//         "Teacher",
//         "Class",
//         "Attendance",
//         "Role",
//         "AcademicYear",
//         "Version",
//         "Section",
//         "Shift",
//         "Group",
//         "ClassConfig",
//         "StudentAdmission",
//         "GroupConfig",
//         "Tenant",
//         "FeeAmount",
//         "FeeHead",
//         "FeeSubHeadConfiguration",
//         "FeeSubHeadRemoval",
//         "FeeSubHead",
//         "Ledger",
//         "Waiver",
//         "Period",
//         "SmsTemplate",
//     ],

// });


import { getSubdomain } from "@/utils/utils";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const baseApi = createApi({
    reducerPath: "api",

    baseQuery: fetchBaseQuery({
        baseUrl: API_URL,
        credentials: "include",

        prepareHeaders: (headers) => {
            const subDomain = getSubdomain();

            if (subDomain) {
                headers.set("X-Tenant", subDomain);
                headers.set("X-Requested-With", "imran")
            }

            return headers;
        },
    }),

    endpoints: () => ({}),

    tagTypes: [
        "Auth",
        "Student",
        "Teacher",
        "Class",
        "Attendance",
        "Role",
        "AcademicYear",
        "Version",
        "Section",
        "Shift",
        "Group",
        "ClassConfig",
        "StudentAdmission",
        "GroupConfig",
        "Tenant",
        "FeeAmount",
        "FeeHead",
        "FeeSubHeadConfiguration",
        "FeeSubHeadRemoval",
        "FeeSubHead",
        "Ledger",
        "Waiver",
        "Period",
        "SmsTemplate",
    ],
});