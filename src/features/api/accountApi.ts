// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
// import {base_url, createToken} from "../../utils/constants.ts";
// import type { RootState } from "../../app/store.ts";
// import type { UserData, UserRegister, UserProfile } from "../../utils/types";
//
// interface AuthResponse {
//     token: string;
//     user: UserProfile;
// }
//
// type UpdateUserPayload = UserData & { login: string };
//
// export const accountApi = createApi({
//     reducerPath: "accountApi",
//     baseQuery: fetchBaseQuery({
//         baseUrl: base_url,
//         prepareHeaders: (headers, { getState }) => {
//             const state = getState() as RootState;
//             const token: string | undefined = (state as unknown as { token?: string }).token;
//             if (token) {
//                 headers.set("Authorization", token);
//
//             }
//             headers.set("Content-Type", "application/json");
//             return headers;
//         },
//     }),
//     tagTypes: ["User"],
//     endpoints: (builder) => ({
//         // POST /account/user -> { token, user }
//         registerUser: builder.mutation<AuthResponse, UserRegister>({
//             query: (body) => ({
//                 url: `/account/user`,
//                 method: "POST",
//                 body,
//             }),
//             invalidatesTags: (res) =>
//                 res?.user?.login ? [{ type: "User", id: res.user.login }] : ["User"],
//         }),
//
//         // POST /account/login (авторизация через готовый Basic-токен в headers)
//         loginUser: builder.mutation<AuthResponse, { login: string; password: string }>({
//             query: ({ login, password }) => {
//                 // импортируешь свой util
//                 // import { createToken } from "../../utils/constants";
//                 const basic = createToken(login, password); // "Basic dXNlcjpwYXNz"
//                 return {
//                     url: `/account/login`,
//                     method: "POST",
//                     headers: { Authorization: basic }, // перезаписываем заголовок ТОЛЬКО для этого запроса
//                 };
//             },
//             invalidatesTags: (res) =>
//                 res?.user?.login ? [{ type: "User", id: res.user.login }] : ["User"],
//         }),
//
//         // GET /account/user/:login
//         getUser: builder.query<UserProfile, string>({
//             query: (login) => `/account/user/${login}`,
//             providesTags: (_res, _err, login) => [{ type: "User", id: login }],
//         }),
//
//         // PATCH /account/user/:login  body: { firstName, lastName }
//         // Аргумент СРАЗУ содержит login — чисто и без getState/queryFn
//         updateUser: builder.mutation<UserData, UpdateUserPayload>({
//             query: ({ login, firstName, lastName }) => ({
//                 url: `/account/user/${login}`,
//                 method: "PATCH",
//                 body: { firstName, lastName },
//             }),
//             invalidatesTags: (_res, _err, { login }) => [{ type: "User", id: login }],
//         }),
//
//         // PATCH /account/password -> text(token)
//         changePassword: builder.mutation<string, { login: string; oldPassword: string; newPassword: string }>({
//             query: ({ login, oldPassword, newPassword }) => {
//                 const basic = createToken(login, oldPassword);
//                 return {
//                     url: `/account/password`,
//                     method: "PATCH",
//                     headers: { Authorization: basic },
//                     body: { newPassword },
//                     responseHandler: (res) => res.text(),
//                 };
//             },
//         }),
//     }),
// });
//
// export const {
//     useRegisterUserMutation,
//     useLoginUserMutation,
//     useGetUserQuery,
//     useUpdateUserMutation,
//     useChangePasswordMutation,
// } = accountApi;
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { base_url, createToken } from "../../utils/constants";
import type { UserData, UserRegister, UserProfile } from "../../utils/types";

interface AuthResponse {
    token: string;
    user: UserProfile;
}

type UpdateUserPayload = UserData & { login: string };

export const accountApi = createApi({
    reducerPath: "accountApi",
    baseQuery: fetchBaseQuery({
        baseUrl: base_url,
        prepareHeaders: (headers, { getState }) => {
            const state = getState() as any;
            const token = (state as any)?.token ?? (state as any)?.token?.value;
            if (token) headers.set("Authorization", token);
            return headers;
        },
    }),
    tagTypes: ["User"],
    endpoints: (builder) => ({
        // Регистрация: сервер может вернуть либо {token,user}, либо сразу профиль.
        registerUser: builder.mutation<AuthResponse, UserRegister>({
            query: (body) => ({
                url: `/account/user`,
                method: "POST",
                body,
            }),
            transformResponse: (resp: unknown): AuthResponse => {
                if (resp && typeof resp === "object" && "user" in (resp as any)) {
                    return resp as AuthResponse; // уже { token, user }
                }
                // сервер вернул профиль — нормализуем
                return { token: "", user: resp as UserProfile };
            },
            invalidatesTags: (res) =>
                res?.user?.login ? [{ type: "User", id: res.user.login }] : ["User"],
        }),

        // Логин: Basic через createToken(login, password)
        loginUser: builder.mutation<AuthResponse, { login: string; password: string }>({
            query: ({ login, password }) => ({
                url: `/account/login`,
                method: "POST",
                headers: { Authorization: createToken(login, password) },
            }),
            // <- ключевая часть: собираем нормальный ответ
            transformResponse: (resp: unknown, _meta, arg): AuthResponse => {
                const asObj = (resp ?? {}) as any;
                const basic = createToken(arg.login, arg.password);

                // Если сервер отдал { token, user } — ок; если token пустой, подменим на Basic
                if (asObj && typeof asObj === "object" && "user" in asObj) {
                    return {
                        token: (typeof asObj.token === "string" && asObj.token.length > 0) ? asObj.token : basic,
                        user: asObj.user as UserProfile,
                    };
                }

                // Если сервер отдал просто профиль — тоже соберём { token, user }
                return {
                    token: basic,
                    user: asObj as UserProfile,
                };
            },
            invalidatesTags: (res) =>
                res?.user?.login ? [{ type: "User", id: res.user.login }] : ["User"],
        }),
        // Профиль
        getUser: builder.query<UserProfile, string>({
            query: (login) => `/account/user/${login}`,
            providesTags: (_res, _err, login) => [{ type: "User", id: login }],
        }),

        // Обновление профиля (имена)
        updateUser: builder.mutation<UserData, UpdateUserPayload>({
            query: ({ login, firstName, lastName }) => ({
                url: `/account/user/${login}`,
                method: "PATCH",
                body: { firstName, lastName },
            }),
            invalidatesTags: (_res, _err, { login }) => [{ type: "User", id: login }],
        }),

        changePassword: builder.mutation<string, { login: string; oldPassword: string; newPassword: string }>({
            query: ({ login, oldPassword, newPassword }) => ({
                url: `/account/password`,
                method: "PATCH",
                headers: {
                    // перезаписываем Authorization на уровне запроса — это перекроет prepareHeaders
                    Authorization: createToken(login, oldPassword),
                    "X-Password": newPassword,
                },
                responseHandler: (res) => res.text(),
            }),
        }),
    }),
});

export const {
    useRegisterUserMutation,
    useLoginUserMutation,
    useGetUserQuery,
    useUpdateUserMutation,
    useChangePasswordMutation,
} = accountApi;
