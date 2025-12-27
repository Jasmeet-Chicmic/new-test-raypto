import {baseApi} from "./baseApi";
import {API_ENDPOINTS, HTTP_METHODS} from "../constants/apiEndpoints";

export const bonusApi = baseApi.injectEndpoints({
 endpoints: (builder) => ({
  getBonusSlidesForUser: builder.query({
   query: () => ({
    url: API_ENDPOINTS.BONUS.SLIDES_FETCH_FOR_USER.url,
    method: HTTP_METHODS.GET,
   }),
  }),
  claimBonus: builder.mutation({
   query: (bonusId) => ({
    url: API_ENDPOINTS.BONUS.CLAIM.url,
    method: HTTP_METHODS.POST,
    body: {bonusId},
   }),
  }),
 }),
 overrideExisting: false,
});

export const {useGetBonusSlidesForUserQuery, useClaimBonusMutation} = bonusApi;
