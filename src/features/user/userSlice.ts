// import {createSlice} from "@reduxjs/toolkit";
// import type {UserProfile} from "../../utils/types";
// import {accountApi} from "../api/accountApi.ts";
//
// const userSlice = createSlice({
//     name: 'user',
//     initialState: {} as UserProfile,
//     reducers: {
//         clearUser: () => ({}  as UserProfile)
//     },
//     extraReducers: builder => {
//         builder
//             .addMatcher(accountApi.endpoints.registerUser.matchFulfilled, (_s, { payload }) => payload.user)
//             .addMatcher(accountApi.endpoints.loginUser.matchFulfilled, (_s, { payload }) => payload.user)
//             // updateUser возвращает только { firstName, lastName } — мержим в стейт
//             .addMatcher(accountApi.endpoints.updateUser.matchFulfilled, (state, { payload }) => {
//                 state.firstName = payload.firstName;
//                 state.lastName = payload.lastName;
//             });
//     }
// })
// export const {clearUser} = userSlice.actions;
// export default userSlice.reducer;

import { createSlice } from "@reduxjs/toolkit";
import type { UserProfile } from "../../utils/types";
import { accountApi } from "../api/accountApi";

const userSlice = createSlice({
    name: "user",
    initialState: {} as UserProfile,
    reducers: {
        clearUser: () => ({} as UserProfile),
    },
    extraReducers: (builder) => {
        builder
            .addMatcher(
                accountApi.endpoints.loginUser.matchFulfilled,
                (_state, { payload }) => payload.user
            )
            .addMatcher(
                accountApi.endpoints.registerUser.matchFulfilled,
                (_state, { payload }) => {
                    const p: any = payload;
                    // поддерживаем оба варианта ответа: {user,...} ИЛИ сразу профиль
                    return ("user" in p ? p.user : p) as UserProfile;
                }
            )
            .addMatcher(
                accountApi.endpoints.getUser.matchFulfilled,
                (_state, { payload }) => payload
            )
            .addMatcher(
                accountApi.endpoints.updateUser.matchFulfilled,
                (state, { payload }) => {
                    state.firstName = payload.firstName;
                    state.lastName = payload.lastName;
                }
            );
    },
});

export const { clearUser } = userSlice.actions;
export default userSlice.reducer;
