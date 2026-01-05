import React, {useState, useCallback} from "react";
import {Link} from "react-router-dom";
import {useTranslation} from "react-i18next";
import CustomSelectDropdown from "../../../../Common/Dropdowns/CustomSelectDropdown";
import {
 useGetGamblingLimitsQuery,
 useAddGamblingLimitMutation,
 useUpdateGamblingLimitMutation,
 useDeleteGamblingLimitMutation,
} from "../../../../../store/api/responsibleGamblingApi";
import {
 USER_SETTINGS_TYPE,
 mapLimitTypeToApi,
 mapApiToLimitType,
 mapPeriodToApi,
 mapApiToPeriod,
} from "../../../../../store/constants/gamblingConstants";
import {CURRENCY} from "../../../../../constants/constants";
import {getCurrencyIcon} from "../../../../../utils/formatters";
import "./GamblingLimits.css";
import {useAppSelector} from "../../../../../store/hooks";

// Initial form state
const INITIAL_FORM_STATE = {
 limitType: "loss",
 limitAmount: "",
 limitPeriod: "day",
};

/**
 * GamblingLimits Component
 * Allows users to set a single loss or wager limit on their gambling activity.
 * Users can only have one limit - add, edit, and delete are handled within the form.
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

 // Edit mode state
 const [isEditMode, setIsEditMode] = useState(false);

 // Local error state for form validation
 const [formError, setFormError] = useState(null);

 // RTK Query hooks
 const {
  data: limitsResponse,
  isLoading: isLoadingLimits,
  isFetching: isFetchingLimits,
  error: fetchError,
 } = useGetGamblingLimitsQuery(undefined, {skip: !token});

 const [addGamblingLimit, {isLoading: isAddingLimit}] =
  useAddGamblingLimitMutation();
 const [updateGamblingLimit, {isLoading: isUpdatingLimit}] =
  useUpdateGamblingLimitMutation();
 const [deleteGamblingLimit, {isLoading: isDeletingLimit}] =
  useDeleteGamblingLimitMutation();

 // Extract limit from API response
 const limitData = limitsResponse?.data;
 const existingLimit = limitData?.gamblingLimit;
 const hasExistingLimit =
  existingLimit && Object.keys(existingLimit).length > 0;
 const limitId = limitData?._id;

 /**
  * Handle limit type change
  */
 const handleLimitTypeChange = useCallback((value) => {
  setFormData((prev) => ({...prev, limitType: value}));
  setFormError(null);
 }, []);

 /**
  * Handle limit amount change
  */
 const handleLimitAmountChange = useCallback((e) => {
  const value = e.target.value;
  if (value === "" || /^\d*\.?\d*$/.test(value)) {
   setFormData((prev) => ({...prev, limitAmount: value}));
   setFormError(null);
  }
 }, []);

 /**
  * Handle limit period change
  */
 const handleLimitPeriodChange = useCallback((value) => {
  setFormData((prev) => ({...prev, limitPeriod: value}));
  setFormError(null);
 }, []);

 /**
  * Validate form data before submission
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
  * Build the API payload from form data
  */
 const buildApiPayload = useCallback(() => {
  return {
   type: USER_SETTINGS_TYPE.GAMBLING_LIMIT,
   gamblingLimit: {
    limitType: mapLimitTypeToApi(formData.limitType),
    amount: parseFloat(formData.limitAmount),
    currency: CURRENCY.ETH, // Always use ETH
    limitPeriod: mapPeriodToApi(formData.limitPeriod),
   },
  };
 }, [formData]);

 /**
  * Handle form submission - calls API to add or update limit
  */
 const handleSubmit = useCallback(async () => {
  if (!validateForm()) return;

  setFormError(null);

  try {
   const payload = buildApiPayload();

   if (isEditMode && hasExistingLimit) {
    await updateGamblingLimit(payload).unwrap();
    console.log("Limit updated successfully");
   } else {
    await addGamblingLimit(payload).unwrap();
    console.log("Limit added successfully");
   }

   // Reset form on success
   setFormData(INITIAL_FORM_STATE);
   setIsEditMode(false);
  } catch (err) {
   const errorMessage =
    err?.data?.message ||
    err?.message ||
    t("responsibleGambling.gamblingLimits.form.errorAddFailed");
   setFormError(errorMessage);
   console.error("Error saving limit:", err);
  }
 }, [
  validateForm,
  buildApiPayload,
  isEditMode,
  hasExistingLimit,
  addGamblingLimit,
  updateGamblingLimit,
  t,
 ]);

 /**
  * Handle edit limit - populates form with existing limit data
  */
 const handleEditLimit = useCallback(() => {
  if (!existingLimit) return;

  setFormData({
   limitType: mapApiToLimitType(existingLimit.limitType),
   limitAmount: String(existingLimit.amount || ""),
   limitPeriod: mapApiToPeriod(existingLimit.limitPeriod),
  });
  setIsEditMode(true);
  setFormError(null);
 }, [existingLimit]);

 /**
  * Cancel edit mode - resets form to initial state
  */
 const handleCancelEdit = useCallback(() => {
  setFormData(INITIAL_FORM_STATE);
  setIsEditMode(false);
  setFormError(null);
 }, []);

 /**
  * Handle limit deletion
  */
 const handleDeleteLimit = useCallback(async () => {
  if (!limitId) return;

  try {
   await deleteGamblingLimit(limitId).unwrap();
   console.log("Limit deleted successfully");
   setFormData(INITIAL_FORM_STATE);
   setIsEditMode(false);
  } catch (err) {
   const errorMessage =
    err?.data?.message ||
    err?.message ||
    t("responsibleGambling.gamblingLimits.form.errorDeleteFailed");
   setFormError(errorMessage);
   console.error("Error deleting limit:", err);
  }
 }, [deleteGamblingLimit, limitId, t]);

 /**
  * Get display label for limit type
  */
 const getLimitTypeLabel = (type) => {
  const frontendType =
   typeof type === "number" ? mapApiToLimitType(type) : type;
  const option = LIMIT_TYPE_OPTIONS.find((opt) => opt.value === frontendType);
  return option ? option.label : frontendType;
 };

 /**
  * Get display label for limit period
  */
 const getLimitPeriodLabel = (period) => {
  const frontendPeriod =
   typeof period === "number" ? mapApiToPeriod(period) : period;
  const option = LIMIT_PERIOD_OPTIONS.find(
   (opt) => opt.value === frontendPeriod
  );
  return option ? option.label : frontendPeriod;
 };

 // Check if any operation is in progress
 const isSubmitting = isAddingLimit || isUpdatingLimit || isDeletingLimit;
 const isLoading = isLoadingLimits || isFetchingLimits;

 // Determine if we should show the form (no existing limit or in edit mode)
 const showForm = !hasExistingLimit || isEditMode;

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
      {isEditMode
       ? t("responsibleGambling.gamblingLimits.editTitle")
       : t("responsibleGambling.gamblingLimits.title")}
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

     {isLoading ? (
      <div className="limits-loading">
       <span>{t("responsibleGambling.gamblingLimits.list.loading")}</span>
      </div>
     ) : showForm ? (
      /* Form Section - Show when no limit exists or in edit mode */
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
          ETH{" "}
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
          <img
           src={getCurrencyIcon(CURRENCY.ETH)}
           alt="ETH"
           style={{width: "20px", height: "20px"}}
          />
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
       {(formError || fetchError) && (
        <div className="error-message">
         {formError ||
          fetchError?.data?.message ||
          t("responsibleGambling.gamblingLimits.form.errorGeneric")}
        </div>
       )}
      </div>
     ) : (
      /* Existing Limit Display - Show when limit exists and not in edit mode */
      <div className="existing-limit-display">
       <div className="limit-summary">
        <div className="limit-summary-header">
         <h3 className="limit-summary-title">
          {t("responsibleGambling.gamblingLimits.list.title")}
         </h3>
        </div>
        <div className="limit-summary-content">
         <div className="limit-summary-row">
          <span className="limit-label">
           {t("responsibleGambling.gamblingLimits.form.limitType")}:
          </span>
          <span className="limit-value">
           {getLimitTypeLabel(existingLimit.limitType)}
          </span>
         </div>
         <div className="limit-summary-row">
          <span className="limit-label">
           {t("responsibleGambling.gamblingLimits.form.limitAmount")}:
          </span>
          <span className="limit-value limit-amount">
           <img
            src={getCurrencyIcon(existingLimit.currency)}
            // alt={getCurrencyLabel(existingLimit.currency)}
            className="limit-currency-icon"
           />
           {existingLimit.amount?.toFixed(2)}{" "}
           {/* {getCurrencyLabel(existingLimit.currency)} */}
          </span>
         </div>
         <div className="limit-summary-row">
          <span className="limit-label">
           {t("responsibleGambling.gamblingLimits.form.limitPeriod")}:
          </span>
          <span className="limit-value">
           {getLimitPeriodLabel(existingLimit.limitPeriod)}
          </span>
         </div>
        </div>
       </div>

       {/* Error Message */}
       {formError && <div className="error-message">{formError}</div>}
      </div>
     )}
    </div>

    {/* Card Footer */}
    <div className="card-footer flex-wrap gap-3">
     <span className="footer-note">
      {t("responsibleGambling.gamblingLimits.form.footerNote")}
     </span>
     <div className="footer-buttons">
      {showForm ? (
       /* Form buttons - Add/Update and Cancel */
       <>
        {isEditMode && (
         <button
          className="btn-cancel-edit"
          onClick={handleCancelEdit}
          disabled={isSubmitting}
         >
          {t("responsibleGambling.gamblingLimits.form.cancel")}
         </button>
        )}
        <button
         className="btn-add-limit"
         onClick={handleSubmit}
         disabled={isSubmitting || !token}
        >
         {isSubmitting
          ? t("responsibleGambling.gamblingLimits.form.saving")
          : isEditMode
          ? t("responsibleGambling.gamblingLimits.form.updateLimit")
          : t("responsibleGambling.gamblingLimits.form.addLimit")}
        </button>
       </>
      ) : (
       /* Existing limit buttons - Edit and Delete */
       <>
        <button
         className="btn-edit-limit"
         onClick={handleEditLimit}
         disabled={isSubmitting}
        >
         {t("responsibleGambling.gamblingLimits.list.edit")}
        </button>
        <button
         className="btn-remove-limit"
         onClick={handleDeleteLimit}
         disabled={isDeletingLimit}
        >
         {isDeletingLimit
          ? t("responsibleGambling.gamblingLimits.list.removing")
          : t("responsibleGambling.gamblingLimits.list.remove")}
        </button>
       </>
      )}
     </div>
    </div>
   </div>
  </div>
 );
};

export default GamblingLimits;
