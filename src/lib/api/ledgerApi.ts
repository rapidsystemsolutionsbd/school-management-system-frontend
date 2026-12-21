


import { baseApi } from "@/lib/api/baseApi";
import { IApiPaginationRequest, IApiResponse } from "../api.types";
import { buildPaginationQuery } from "../apiQueryBuilder";
import { ILedgerSetupForm } from "@/app/(dashboard)/accounts/setup/ledger/ledger-setup.schema";
import { ILedgerSetup } from "@/app/(dashboard)/accounts/setup/ledger/ledger-setup.types";


type ILedgerPayload = Omit<ILedgerSetupForm, "sl"> & {
    sl: number;
};

export const ledgerApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        // Get All Ledgers
        getAllLedgers: builder.query<
            IApiResponse<ILedgerSetup[]>,
            IApiPaginationRequest | void
        >({
            query: (params) => ({
                url: `/finance/ledgers${buildPaginationQuery(params)}`,
                method: "GET",
            }),
            providesTags: ["Ledger"],
        }),

        // Create Ledger
        createLedger: builder.mutation<
            ILedgerSetup,
            ILedgerPayload
        >({
            query: (body) => ({
                url: "/finance/ledgers",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Ledger"],
        }),

        // Get Ledger By ID
        getLedgerById: builder.query<
            ILedgerSetup,
            string
        >({
            query: (id) => ({
                url: `/finance/ledgers/${id}`,
                method: "GET",
            }),
            providesTags: ["Ledger"],
        }),

        // Update Ledger
        updateLedger: builder.mutation<
            ILedgerSetup,
            { id: string; body: ILedgerPayload }
        >({
            query: ({ id, body }) => ({
                url: `/finance/ledgers/${id}`,
                method: "PUT",
                body,
            }),
            invalidatesTags: ["Ledger"],
        }),

        // Delete Ledger
        deleteLedger: builder.mutation<
            void,
            string
        >({
            query: (id) => ({
                url: `/finance/ledgers/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Ledger"],
        }),

    }),
});

export const {
    useGetAllLedgersQuery,
    useGetLedgerByIdQuery,
    useCreateLedgerMutation,
    useUpdateLedgerMutation,
    useDeleteLedgerMutation,
} = ledgerApi;
