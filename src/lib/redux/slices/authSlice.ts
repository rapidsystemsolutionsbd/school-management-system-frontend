
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type {
    IAuthState,
    IUser,
} from "@/features/auth/auth.types";

const initialState: IAuthState = {
    user: null,
    isAuthenticated: false,
};

const authSlice = createSlice({
    name: "auth",
    initialState,

    reducers: {
        setCredentials: (state, action: PayloadAction<IUser>) => {
            console.log({ state, action })
            state.user = action.payload;
            state.isAuthenticated = true;
        },

        clearCredentials: (state) => {
            state.user = null;
            state.isAuthenticated = false;
        },
    },
});

export const {
    setCredentials,
    clearCredentials,
} = authSlice.actions;

export default authSlice.reducer;
