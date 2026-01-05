import {baseApi} from "./baseApi";
import {API_ENDPOINTS, HTTP_METHODS} from "../constants/apiEndpoints";
import {USER_SETTINGS_TYPE} from "../constants/gamblingConstants";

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
    url: `${API_ENDPOINTS.RESPONSIBLE_GAMBLING.USER_SETTING.url}?type=${USER_SETTINGS_TYPE.GAMBLING_LIMIT}`,
    method: HTTP_METHODS.GET,
   }),
   providesTags: ["GamblingLimits"],
  }),

  /**
   * Add a new gambling limit (using PUT)
   * @param {Object} body - Limit data matching API specification
   * @param {number} body.type - Setting type (1 for GAMBLING_LIMIT)
   * @param {Object} body.gamblingLimit - Gambling limit details
   * @param {number} body.gamblingLimit.limitType - 1 for loss, 2 for wager
   * @param {number} body.gamblingLimit.amount - Limit amount
   * @param {number} body.gamblingLimit.currency - Currency type (1 for USD)
   * @param {number} body.gamblingLimit.limitPeriod - 1 for daily, 2 for weekly, 3 for monthly
   */
  addGamblingLimit: builder.mutation({
   query: (body) => ({
    url: API_ENDPOINTS.RESPONSIBLE_GAMBLING.USER_SETTING.url,
    method: HTTP_METHODS.PUT,
    body,
   }),
   invalidatesTags: ["GamblingLimits"],
  }),

  /**
   * Update an existing gambling limit (using PUT)
   * Same as add - the API uses PUT for both add and update
   */
  updateGamblingLimit: builder.mutation({
   query: (body) => ({
    url: API_ENDPOINTS.RESPONSIBLE_GAMBLING.USER_SETTING.url,
    method: HTTP_METHODS.PUT,
    body,
   }),
   invalidatesTags: ["GamblingLimits"],
  }),

  /**
   * Delete an existing gambling limit
   * @param {string} userSettingId - ID of the user setting to delete
   */
  deleteGamblingLimit: builder.mutation({
   query: (userSettingId) => ({
    url: API_ENDPOINTS.RESPONSIBLE_GAMBLING.USER_SETTING.url,
    method: HTTP_METHODS.DELETE,
    body: {userSettingId},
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
   query: ({id, ...body}) => ({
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
 useUpdateGamblingLimitMutation,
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
