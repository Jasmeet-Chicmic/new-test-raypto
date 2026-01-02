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
   query: ({
    skip = 0,
    limit = 10,
    sortKey,
    sortDirection = -1,
    searchString,
    fromDate,
    toDate,
   } = {}) => {
    const params = new URLSearchParams();
    params.append("skip", skip);
    params.append("limit", limit);
    params.append("sortDirection", sortDirection);
    if (sortKey) params.append("sortKey", sortKey);
    if (searchString) params.append("searchString", searchString);
    if (fromDate) params.append("fromDate", fromDate);
    if (toDate) params.append("toDate", toDate);
    return {
     url: `${API_ENDPOINTS.USER.REFERRED_USERS.url}?${params.toString()}`,
     method: HTTP_METHODS.GET,
    };
   },
  }),
  getReferredUsersStats: builder.query({
   query: () => ({
    url: API_ENDPOINTS.USER.REFERRED_USERS_STATS.url,
    method: HTTP_METHODS.GET,
   }),
  }),
  pauseAccount: builder.mutation({
   query: (body) => ({
    url: API_ENDPOINTS.USER.PAUSE_ACCOUNT.url,
    method: HTTP_METHODS.PUT,
    body,
   }),
   invalidatesTags: ["UserProfile"],
  }),
  getLoginHistory: builder.query({
   query: ({
    skip = 0,
    limit = 10,
    sortKey = "createdAt",
    sortDirection = -1,
    fromDate,
    toDate,
   } = {}) => {
    const params = new URLSearchParams();
    params.append("skip", skip);
    params.append("limit", limit);
    params.append("sortKey", sortKey);
    params.append("sortDirection", sortDirection);
    if (fromDate) params.append("fromDate", fromDate);
    if (toDate) params.append("toDate", toDate);
    return {
     url: `${API_ENDPOINTS.USER.LOGIN_HISTORY.url}?${params.toString()}`,
     method: HTTP_METHODS.GET,
    };
   },
  }),
  getReferralConfig: builder.query({
   query: (type = 3) => ({
    url: `${API_ENDPOINTS.CONFIG.FETCH_FOR_USER.url}?type=${type}`,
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
 useGetReferredUsersStatsQuery,
 usePauseAccountMutation,
 useGetLoginHistoryQuery,
 useGetReferralConfigQuery,
} = userApi;
