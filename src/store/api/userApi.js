import {baseApi} from "./baseApi";
import {API_ENDPOINTS, HTTP_METHODS} from "../constants/apiEndpoints";

export const userApi = baseApi.injectEndpoints({
 endpoints: (builder) => ({
  getProfile: builder.query({
   query: () => ({
    url: API_ENDPOINTS.USER.PROFILE.url,
    method: HTTP_METHODS.GET,
   }),
   providesTags: ["UserProfile"],
  }),
  updateProfile: builder.mutation({
   query: (body) => ({
    url: API_ENDPOINTS.USER.UPDATE_PROFILE.url,
    method: HTTP_METHODS.PUT,
    body,
   }),
   invalidatesTags: ["UserProfile"],
  }),
  toggleTwoFactor: builder.mutation({
   query: (body) => ({
    url: API_ENDPOINTS.USER.TOGGLE_TWO_FACTOR.url,
    method: HTTP_METHODS.POST,
    body,
   }),
  }),
  verifyTwoFactor: builder.mutation({
   query: (body) => ({
    url: API_ENDPOINTS.USER.VERIFY_TWO_FACTOR.url,
    method: HTTP_METHODS.POST,
    body,
   }),
   invalidatesTags: ["UserProfile"],
  }),
  regenerateBackupCodes: builder.mutation({
   query: () => ({
    url: API_ENDPOINTS.USER.REGENERATE_BACKUP_CODES.url,
    method: HTTP_METHODS.POST,
   }),
  }),
  sendVerifyEmail: builder.mutation({
   query: () => ({
    url: API_ENDPOINTS.USER.SEND_VERIFY_EMAIL.url,
    method: HTTP_METHODS.POST,
   }),
  }),
  verifyEmail: builder.mutation({
   query: ({token}) => ({
    url: API_ENDPOINTS.USER.VERIFY_EMAIL.url,
    method: HTTP_METHODS.POST,
    headers: {
     authorization: token,
    },
   }),
   invalidatesTags: ["UserProfile"],
  }),
  getReferredUsers: builder.query({
   query: ({skip = 0, limit = 10, sortDirection = -1} = {}) => ({
    url: `${API_ENDPOINTS.USER.REFERRED_USERS.url}?skip=${skip}&limit=${limit}&sortDirection=${sortDirection}`,
    method: HTTP_METHODS.GET,
   }),
  }),
 }),
 overrideExisting: false,
});

export const {
 useGetProfileQuery,
 useUpdateProfileMutation,
 useToggleTwoFactorMutation,
 useVerifyTwoFactorMutation,
 useRegenerateBackupCodesMutation,
 useSendVerifyEmailMutation,
 useVerifyEmailMutation,
 useGetReferredUsersQuery,
} = userApi;
