import { baseApi } from "./baseApi";
import { API_ENDPOINTS, HTTP_METHODS } from "../constants/apiEndpoints";
import { setAuthToken, clearAuthToken } from "../slices/authSlice";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: API_ENDPOINTS.AUTH.LOGIN.url,
        method: HTTP_METHODS.POST,
        body: credentials,
      }),
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          const token = data?.data?.token;
          if (token) {
            dispatch(setAuthToken(token));
          } else {
            dispatch(clearAuthToken());
          }
        } catch (error) {
          dispatch(clearAuthToken());
          throw error;
        }
      },
    }),
    logout: builder.mutation({
      query: () => ({
        url: API_ENDPOINTS.AUTH.LOGOUT.url,
        method: HTTP_METHODS.POST,
      }),
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          dispatch(clearAuthToken());
        } catch (error) {
          dispatch(clearAuthToken());
          throw error;
        }
      },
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

export const { useLoginMutation, useLogoutMutation, useGetCurrentUserQuery } = authApi;

