import { baseApi } from "./baseApi";
import { API_ENDPOINTS, HTTP_METHODS } from "../constants/apiEndpoints";

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query({
      query: () => ({
        url: API_ENDPOINTS.USER.PROFILE.url,
        method: HTTP_METHODS.GET,
      }),
    }),
    updateProfile: builder.mutation({
      query: (body) => ({
        url: API_ENDPOINTS.USER.UPDATE_PROFILE.url,
        method: HTTP_METHODS.PUT,
        body,
      }),
    }),
  }),
  overrideExisting: false,
});

export const { useGetProfileQuery, useUpdateProfileMutation } = userApi;


