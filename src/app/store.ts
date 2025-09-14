import { configureStore } from '@reduxjs/toolkit'
import user from "../features/user/userSlice.ts";
import token from "../features/token/tokenSlice.ts";
import type {UserProfile} from "../utils/types";
import {accountApi} from "../features/api/accountApi.ts";


export const store = configureStore({
    reducer: {
        user, token,
        [accountApi.reducerPath]: accountApi.reducer,

    },    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(accountApi.middleware),
    preloadedState: JSON.parse(localStorage.getItem('state') || '{}') as {user:UserProfile, token:string}
})

store.subscribe(() => localStorage.setItem('state', JSON.stringify(store.getState()))) // подписка стора на изменение стора
 // Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch