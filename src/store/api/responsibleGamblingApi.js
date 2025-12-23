import { baseApi } from "./baseApi";
import { API_ENDPOINTS, HTTP_METHODS } from "../constants/apiEndpoints";

/**
 * RTK Query API for Responsible Gambling features
 * Includes endpoints for gambling limits and deposit limits management
 */
export const responsibleGamblingApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // ========================================
        // GAMBLING LIMITS ENDPOINTS
        // ========================================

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

        // ========================================
        // DEPOSIT LIMITS ENDPOINTS
        // ========================================

        /**
         * Get all deposit limits for the current user
         * @returns {Array} List of user's deposit limits
         */
        getDepositLimits: builder.query({
            query: () => ({
                url: API_ENDPOINTS.RESPONSIBLE_GAMBLING.GET_DEPOSIT_LIMITS.url,
                method: HTTP_METHODS.GET,
            }),
            providesTags: ["DepositLimits"],
        }),

        /**
         * Add a new deposit limit
         * @param {Object} body - Limit data
         * @param {number} body.amount - Limit amount
         * @param {string} body.period - Limit period ('daily', 'weekly', or 'monthly')
         */
        addDepositLimit: builder.mutation({
            query: (body) => ({
                url: API_ENDPOINTS.RESPONSIBLE_GAMBLING.ADD_DEPOSIT_LIMIT.url,
                method: HTTP_METHODS.POST,
                body,
            }),
            invalidatesTags: ["DepositLimits"],
        }),

        /**
         * Update an existing deposit limit
         * @param {Object} body - Limit data with ID
         * @param {string|number} body.id - Limit ID
         * @param {number} body.amount - New limit amount
         * @param {string} body.period - Limit period
         */
        updateDepositLimit: builder.mutation({
            query: ({ id, ...body }) => ({
                url: API_ENDPOINTS.RESPONSIBLE_GAMBLING.UPDATE_DEPOSIT_LIMIT.url(id),
                method: HTTP_METHODS.PUT,
                body,
            }),
            invalidatesTags: ["DepositLimits"],
        }),

        /**
         * Delete an existing deposit limit
         * @param {string|number} limitId - ID of the limit to delete
         */
        deleteDepositLimit: builder.mutation({
            query: (limitId) => ({
                url: API_ENDPOINTS.RESPONSIBLE_GAMBLING.DELETE_DEPOSIT_LIMIT.url(limitId),
                method: HTTP_METHODS.DELETE,
            }),
            invalidatesTags: ["DepositLimits"],
        }),

        // ========================================
        // SELF ASSESSMENT ENDPOINTS
        // ========================================

        /**
         * Get latest self-assessment result
         * @returns {Object} Latest assessment result
         */
        getSelfAssessment: builder.query({
            query: () => ({
                url: API_ENDPOINTS.RESPONSIBLE_GAMBLING.GET_SELF_ASSESSMENT.url,
                method: HTTP_METHODS.GET,
            }),
            providesTags: ["SelfAssessment"],
        }),

        /**
         * Submit a new self-assessment
         * @param {Object} body - Assessment data
         */
        submitSelfAssessment: builder.mutation({
            query: (body) => ({
                url: API_ENDPOINTS.RESPONSIBLE_GAMBLING.SUBMIT_SELF_ASSESSMENT.url,
                method: HTTP_METHODS.POST,
                body,
            }),
            invalidatesTags: ["SelfAssessment"],
        }),

        // ========================================
        // BUDGET CALCULATOR ENDPOINTS
        // ========================================

        /**
         * Get user's budget data
         * @returns {Object} Budget data
         */
        getBudget: builder.query({
            query: () => ({
                url: API_ENDPOINTS.RESPONSIBLE_GAMBLING.GET_BUDGET.url,
                method: HTTP_METHODS.GET,
            }),
            providesTags: ["BudgetCalculator"],
        }),

        /**
         * Save user's budget data
         * @param {Object} body - Budget data
         */
        saveBudget: builder.mutation({
            query: (body) => ({
                url: API_ENDPOINTS.RESPONSIBLE_GAMBLING.SAVE_BUDGET.url,
                method: HTTP_METHODS.POST,
                body,
            }),
            invalidatesTags: ["BudgetCalculator"],
        }),
    }),
    overrideExisting: false,
});

export const {
    // Gambling Limits
    useGetGamblingLimitsQuery,
    useAddGamblingLimitMutation,
    useDeleteGamblingLimitMutation,
    // Deposit Limits
    useGetDepositLimitsQuery,
    useAddDepositLimitMutation,
    useUpdateDepositLimitMutation,
    useDeleteDepositLimitMutation,
    // Self Assessment
    useGetSelfAssessmentQuery,
    useSubmitSelfAssessmentMutation,
    // Budget Calculator
    useGetBudgetQuery,
    useSaveBudgetMutation,
} = responsibleGamblingApi;
