import { baseApi } from "./baseApi";
import { API_ENDPOINTS, HTTP_METHODS } from "../constants/apiEndpoints";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: API_ENDPOINTS.AUTH.LOGIN.url,
        method: HTTP_METHODS.POST,
        body: credentials,
      }),
    }),
    getCurrentUser: builder.query({
      query: () => ({
        url: API_ENDPOINTS.AUTH.CURRENT_USER.url,
        method: HTTP_METHODS.GET,
      }),
      providesTags: ["Example"],
    }),
  }),
  overrideExisting: false,
});

export const { useLoginMutation, useGetCurrentUserQuery } = authApi;

