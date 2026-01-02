import React, {useState, useCallback} from "react";
import {Link} from "react-router-dom";
import {useTranslation} from "react-i18next";
import CustomSelectDropdown from "../../../../Common/Dropdowns/CustomSelectDropdown";
import {
 useGetGamblingLimitsQuery,
 useAddGamblingLimitMutation,
 useDeleteGamblingLimitMutation,
} from "../../../../../store/api/responsibleGamblingApi";
import "./GamblingLimits.css";
import { useAppSelector } from "../../../../../store/hooks";

// Initial form state
const INITIAL_FORM_STATE = {
 limitType: "loss",
 limitAmount: "",
 limitPeriod: "day",
};

/**
 * GamblingLimits Component
 * Allows users to set loss and wager limits on their gambling activity.
 * Integrates with RTK Query API for data management.
 */
const GamblingLimits = () => {
 const {t} = useTranslation();
 const {token} = useAppSelector((state) => state.auth);
 // Constants for dropdown options
 const LIMIT_TYPE_OPTIONS = [
  {value: "loss", label: t("responsibleGambling.gamblingLimits.options.loss")},
  {
   value: "wager",
   label: t("responsibleGambling.gamblingLimits.options.wager"),
  },
 ];

 const LIMIT_PERIOD_OPTIONS = [
  {value: "day", label: t("responsibleGambling.gamblingLimits.options.day")},
  {value: "week", label: t("responsibleGambling.gamblingLimits.options.week")},
  {
   value: "month",
   label: t("responsibleGambling.gamblingLimits.options.month"),
  },
 ];

 // Form state
 const [formData, setFormData] = useState(INITIAL_FORM_STATE);

 // Local error state for form validation
 const [formError, setFormError] = useState(null);

 // RTK Query hooks
 const {
  data: limitsResponse,
  isLoading: isLoadingLimits,
  isFetching: isFetchingLimits,
  error: fetchError,
  refetch: refetchLimits,
 } = useGetGamblingLimitsQuery();

 const [addGamblingLimit, {isLoading: isAddingLimit}] =
  useAddGamblingLimitMutation();
 const [deleteGamblingLimit, {isLoading: isDeletingLimit}] =
  useDeleteGamblingLimitMutation();

 // Extract limits from API response
 const limits = limitsResponse?.data || limitsResponse?.limits || [];

 /**
  * Handle limit type change
  * @param {string} value - Selected limit type
  */
 const handleLimitTypeChange = useCallback((value) => {
  setFormData((prev) => ({...prev, limitType: value}));
  setFormError(null);
 }, []);

 /**
  * Handle limit amount change
  * @param {Event} e - Input change event
  */
 const handleLimitAmountChange = useCallback((e) => {
  const value = e.target.value;
  // Allow only numbers and decimal point
  if (value === "" || /^\d*\.?\d*$/.test(value)) {
   setFormData((prev) => ({...prev, limitAmount: value}));
   setFormError(null);
  }
 }, []);

 /**
  * Handle limit period change
  * @param {string} value - Selected limit period
  */
 const handleLimitPeriodChange = useCallback((value) => {
  setFormData((prev) => ({...prev, limitPeriod: value}));
  setFormError(null);
 }, []);

 /**
  * Validate form data before submission
  * @returns {boolean} - True if valid, false otherwise
  */
 const validateForm = useCallback(() => {
  const amount = parseFloat(formData.limitAmount);

  if (!formData.limitAmount || isNaN(amount) || amount <= 0) {
   setFormError(
    t("responsibleGambling.gamblingLimits.form.errorInvalidAmount")
   );
   return false;
  }

  return true;
 }, [formData.limitAmount, t]);

 /**
  * Handle form submission - calls API to add new limit
  */
 const handleSubmit = useCallback(async () => {
  if (!validateForm()) return;

  setFormError(null);

  try {
   const payload = {
    type: formData.limitType,
    amount: parseFloat(formData.limitAmount),
    period: formData.limitPeriod,
   };

   const result = await addGamblingLimit(payload).unwrap();

   // Reset form on success
   setFormData(INITIAL_FORM_STATE);

   console.log("Limit added successfully:", result);
  } catch (err) {
   const errorMessage =
    err?.data?.message ||
    err?.message ||
    t("responsibleGambling.gamblingLimits.form.errorAddFailed");
   setFormError(errorMessage);
   console.error("Error adding limit:", err);
  }
 }, [formData, validateForm, addGamblingLimit, t]);

 /**
  * Handle limit deletion - calls API to delete limit
  * @param {number|string} limitId - ID of the limit to delete
  */
 const handleDeleteLimit = useCallback(
  async (limitId) => {
   try {
    await deleteGamblingLimit(limitId).unwrap();
    console.log("Limit deleted successfully:", limitId);
   } catch (err) {
    const errorMessage =
     err?.data?.message ||
     err?.message ||
     t("responsibleGambling.gamblingLimits.form.errorDeleteFailed");
    setFormError(errorMessage);
    console.error("Error deleting limit:", err);
   }
  },
  [deleteGamblingLimit, t]
 );

 /**
  * Get display label for limit type
  * @param {string} type - Limit type value
  * @returns {string} - Display label
  */
 const getLimitTypeLabel = (type) => {
  const option = LIMIT_TYPE_OPTIONS.find((opt) => opt.value === type);
  return option ? option.label : type;
 };

 /**
  * Get display label for limit period
  * @param {string} period - Limit period value
  * @returns {string} - Display label
  */
 const getLimitPeriodLabel = (period) => {
  const option = LIMIT_PERIOD_OPTIONS.find((opt) => opt.value === period);
  return option ? option.label : period;
 };

 // Check if any operation is in progress
 const isSubmitting = isAddingLimit || isDeletingLimit;

 return (
  <div className="gambling-limits-page">
   {/* Hero Banner */}
   <div className="gambling-limits-hero">
    <div className="hero-icon">
     <svg viewBox="0 0 24 24" fill="currentColor" width="48" height="48">
      <path d="M4 9h4v11H4V9zm6-5h4v16h-4V4zm6 8h4v8h-4v-8z" opacity="0.5" />
      <path d="M4 9h4v11H4V9z" fill="#71D200" />
      <path d="M10 4h4v16h-4V4z" fill="#71D200" />
      <path d="M16 12h4v8h-4v-8z" fill="#71D200" />
      <path d="M2 20h20v2H2v-2z" fill="#71D200" opacity="0.3" />
     </svg>
    </div>
   </div>

   {/* Main Card */}
   <div className="limits-card">
    <div className="card-content">
     <h2 className="card-title">
      {t("responsibleGambling.gamblingLimits.title")}
     </h2>
     <p className="card-description">
      {t("responsibleGambling.gamblingLimits.description1")}
     </p>
     <p className="card-description" style={{marginTop: "16px"}}>
      {t("responsibleGambling.gamblingLimits.description2")}{" "}
      <Link to="/responsible-gambling/raypto-smart" className="text-link-bold">
       Raypto Smart
      </Link>
      .
     </p>

     <div className="limits-divider" />

     {/* Form Section */}
     <div className="limits-form">
      {/* Limit Type Dropdown */}
      <div className="form-group">
       <label className="form-label">
        {t("responsibleGambling.gamblingLimits.form.limitType")}
       </label>
       <CustomSelectDropdown
        options={LIMIT_TYPE_OPTIONS}
        value={formData.limitType}
        onChange={handleLimitTypeChange}
        disabled={isSubmitting}
        className="limits-dropdown"
       />
      </div>

      {/* Limit Amount Input */}
      <div className="form-group">
       <div className="form-label-row">
        <label className="form-label">
         {t("responsibleGambling.gamblingLimits.form.limitAmount")}{" "}
         <span className="required">
          {t("responsibleGambling.gamblingLimits.form.required")}
         </span>
        </label>
        <span className="amount-display">
         $
         {formData.limitAmount
          ? parseFloat(formData.limitAmount).toFixed(2)
          : "0.00"}
        </span>
       </div>
       <div className="amount-input-wrapper">
        <input
         type="text"
         inputMode="decimal"
         className="amount-input"
         placeholder={t("responsibleGambling.gamblingLimits.form.placeholder")}
         value={formData.limitAmount}
         onChange={handleLimitAmountChange}
         disabled={isSubmitting}
        />
        <div className="currency-icon">
         <span className="dollar-sign">$</span>
        </div>
       </div>
      </div>

      {/* Limit Period Dropdown */}
      <div className="form-group">
       <label className="form-label">
        {t("responsibleGambling.gamblingLimits.form.limitPeriod")}
       </label>
       <CustomSelectDropdown
        options={LIMIT_PERIOD_OPTIONS}
        value={formData.limitPeriod}
        onChange={handleLimitPeriodChange}
        disabled={isSubmitting}
        className="limits-dropdown"
       />
      </div>

      {/* Error Message */}
      {/* {(formError || fetchError) && (
       <div className="error-message">
        {formError ||
         fetchError?.data?.message ||
         t("responsibleGambling.gamblingLimits.form.errorGeneric")}
       </div>
      )} */}
     </div>
    </div>

    {/* Card Footer */}
    <div className="card-footer flex-wrap gap-3">
     <span className="footer-note">
      {t("responsibleGambling.gamblingLimits.form.footerNote")}
     </span>
     <button
      className="btn-add-limit"
      onClick={handleSubmit}
      disabled={isSubmitting || !token}
     >
      {isAddingLimit
       ? t("responsibleGambling.gamblingLimits.form.adding")
       : t("responsibleGambling.gamblingLimits.form.addLimit")}
     </button>
    </div>
   </div>

   {/* Existing Limits Section */}
   <div className="existing-limits-section">
    {isLoadingLimits || isFetchingLimits ? (
     <div className="limits-loading">
      <span>{t("responsibleGambling.gamblingLimits.list.loading")}</span>
     </div>
    ) : limits.length === 0 ? (
     <div className="no-limits">
      <div className="no-limits-icon">
       <svg viewBox="0 0 24 24" fill="currentColor" width="64" height="64">
        <path d="M4 9h4v11H4V9zm6-5h4v16h-4V4zm6 8h4v8h-4v-8z" fill="#71D200" />
        <circle cx="20" cy="6" r="3" fill="#71D200" />
       </svg>
      </div>
      <p className="no-limits-text">
       {t("responsibleGambling.gamblingLimits.list.noLimits")}
      </p>
     </div>
    ) : (
     <div className="limits-list">
      <h3 className="limits-list-title">
       {t("responsibleGambling.gamblingLimits.list.title")}
      </h3>
      {limits.map((limit) => (
       <div key={limit.id || limit._id} className="limit-item">
        <div className="limit-info">
         <span className="limit-type">
          {getLimitTypeLabel(limit.type)}{" "}
          {t("responsibleGambling.gamblingLimits.list.limitSuffix")}
         </span>
         <span className="limit-details">
          ${(limit.amount || 0).toFixed(2)} /{" "}
          {getLimitPeriodLabel(limit.period)}
         </span>
        </div>
        <button
         className="btn-remove-limit"
         onClick={() => handleDeleteLimit(limit.id || limit._id)}
         disabled={isDeletingLimit}
        >
         {isDeletingLimit
          ? t("responsibleGambling.gamblingLimits.list.removing")
          : t("responsibleGambling.gamblingLimits.list.remove")}
        </button>
       </div>
      ))}
     </div>
    )}
   </div>
  </div>
 );
};

export default GamblingLimits;
