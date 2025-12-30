import {baseApi} from "./baseApi";
import {API_ENDPOINTS, HTTP_METHODS} from "../constants/apiEndpoints";
import {setAuthToken, setTempToken, clearAuthToken} from "../slices/authSlice";

export const authApi = baseApi.injectEndpoints({
 endpoints: (builder) => ({
  login: builder.mutation({
   query: (credentials) => ({
    url: API_ENDPOINTS.AUTH.LOGIN.url,
    method: HTTP_METHODS.POST,
    body: credentials,
   }),
   // Note: onQueryStarted removed - token handling done in component
  }),
  verifyOtp: builder.mutation({
   queryFn: async (body, {getState}, extraOptions, baseQuery) => {
    const state = getState();
    const tempToken = state.auth.tempToken;

    const result = await baseQuery({
     url: API_ENDPOINTS.AUTH.VERIFY_OTP.url,
     method: HTTP_METHODS.POST,
     body,
     headers: {
      Authorization: `${tempToken}`,
     },
    });

    return result;
   },
   async onQueryStarted(arg, {dispatch, queryFulfilled}) {
    try {
     const {data} = await queryFulfilled;
     if (data?.status) {
      const token = data?.data?.token;
      if (token) {
       dispatch(setAuthToken(token));
      }
     }
    } catch (error) {
     throw error;
    }
   },
  }),
  logout: builder.mutation({
   query: () => ({
    url: API_ENDPOINTS.AUTH.LOGOUT.url,
    method: HTTP_METHODS.POST,
   }),
   async onQueryStarted(arg, {dispatch, queryFulfilled}) {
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

export const {
 useLoginMutation,
 useVerifyOtpMutation,
 useLogoutMutation,
 useGetCurrentUserQuery,
} = authApi;
