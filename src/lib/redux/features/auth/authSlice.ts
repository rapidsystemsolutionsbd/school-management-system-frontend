import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { IUser } from "@/types/auth";

interface IAuthState {
    user: IUser | null;
    accessToken: string | null;
}

const initialState: IAuthState = {
    user: null,
    accessToken: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setCredentials: (
            state,
            action: PayloadAction<{
                user: IUser;
                accessToken: string;
            }>
        ) => {
            state.user = action.payload.user;
            state.accessToken = action.payload.accessToken;
        },

        logout: (state) => {
            state.user = null;
            state.accessToken = null;
        },
    },
});

export const {
    setCredentials,
    logout,
} = authSlice.actions;

export default authSlice.reducer;