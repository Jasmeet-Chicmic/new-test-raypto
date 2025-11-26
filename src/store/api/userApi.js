import { baseApi } from "./baseApi";
import { API_ENDPOINTS, HTTP_METHODS } from "../constants/apiEndpoints";

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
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

export const { useUpdateProfileMutation } = userApi;


