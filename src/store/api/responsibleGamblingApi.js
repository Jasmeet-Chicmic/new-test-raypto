import { baseApi } from "./baseApi";
import { API_ENDPOINTS, HTTP_METHODS } from "../constants/apiEndpoints";

/**
 * RTK Query API for Responsible Gambling features
 * Includes endpoints for gambling limits management
 */
export const responsibleGamblingApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        /**
         * Get all gambling limits for the current user
         * @returns {Array} List of user's gambling limits
         */
        getGamblingLimits: builder.query({
            query: () => ({
                url: API_ENDPOINTS.RESPONSIBLE_GAMBLING.GET_LIMITS.url,
                method: HTTP_METHODS.GET,
            }),
            providesTags: ["GamblingLimits"],
        }),

        /**
         * Add a new gambling limit
         * @param {Object} body - Limit data
         * @param {string} body.type - Limit type ('loss' or 'wager')
         * @param {number} body.amount - Limit amount
         * @param {string} body.period - Limit period ('day', 'week', or 'month')
         */
        addGamblingLimit: builder.mutation({
            query: (body) => ({
                url: API_ENDPOINTS.RESPONSIBLE_GAMBLING.ADD_LIMIT.url,
                method: HTTP_METHODS.POST,
                body,
            }),
            invalidatesTags: ["GamblingLimits"],
        }),

        /**
         * Delete an existing gambling limit
         * @param {string|number} limitId - ID of the limit to delete
         */
        deleteGamblingLimit: builder.mutation({
            query: (limitId) => ({
                url: API_ENDPOINTS.RESPONSIBLE_GAMBLING.DELETE_LIMIT.url(limitId),
                method: HTTP_METHODS.DELETE,
            }),
            invalidatesTags: ["GamblingLimits"],
        }),
    }),
    overrideExisting: false,
});

export const {
    useGetGamblingLimitsQuery,
    useAddGamblingLimitMutation,
    useDeleteGamblingLimitMutation,
} = responsibleGamblingApi;
