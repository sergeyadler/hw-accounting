import { createSlice } from "@reduxjs/toolkit";
import { accountApi } from "../api/accountApi";

const tokenSlice = createSlice({
    name: "token",
    initialState: "" as string, // ← строка
    reducers: {
        setToken: (_state, action: { payload: string }) => action.payload ?? "",
        clearToken: () => "",
    },
    extraReducers: (builder) => {
        builder
            .addMatcher(accountApi.endpoints.loginUser.matchFulfilled, (_s, { payload }) => payload?.token ?? "")
            .addMatcher(accountApi.endpoints.changePassword.matchFulfilled, (_s, { payload }) => payload ?? "")
    },
});

export const { setToken, clearToken } = tokenSlice.actions;
export default tokenSlice.reducer;
