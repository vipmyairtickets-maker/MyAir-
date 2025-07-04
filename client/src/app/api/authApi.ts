import type {
  AuthResponce,
  LoginCredential,
  RegisterCredential,
} from "@/types/auth.type";
import type { User } from "@/types/user.type";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const BASE_URL = import.meta.env.VITE_BACK_END_BASE_URL;

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL + "/authentication/",
    credentials: "include",
  }),
  endpoints: (build) => ({
    login: build.mutation<AuthResponce, LoginCredential>({
      query: (credentials) => ({
        url: "login",
        method: "POST",
        body: credentials,
      }),
    }),
    register: build.mutation<AuthResponce, RegisterCredential>({
      query: (credentials) => ({
        url: "register",
        method: "POST",
        body: credentials,
      }),
    }),
    me: build.query<User, void>({
      query: () => "me",
    }),
  }),
});

export const { useLoginMutation, useMeQuery, useRegisterMutation } = authApi;
