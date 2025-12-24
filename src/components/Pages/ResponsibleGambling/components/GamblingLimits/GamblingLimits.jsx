import React, { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import CustomSelectDropdown from "../../../../Common/Dropdowns/CustomSelectDropdown";
import {
    useGetGamblingLimitsQuery,
    useAddGamblingLimitMutation,
    useDeleteGamblingLimitMutation,
} from "../../../../../store/api/responsibleGamblingApi";
import "./GamblingLimits.css";

// Constants for dropdown options
const LIMIT_TYPE_OPTIONS = [
    { value: "loss", label: "Loss" },
    { value: "wager", label: "Wager" },
];

const LIMIT_PERIOD_OPTIONS = [
    { value: "day", label: "Day" },
    { value: "week", label: "Week" },
    { value: "month", label: "Month" },
];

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

    const [addGamblingLimit, { isLoading: isAddingLimit }] = useAddGamblingLimitMutation();
    const [deleteGamblingLimit, { isLoading: isDeletingLimit }] = useDeleteGamblingLimitMutation();

    // Extract limits from API response
    const limits = limitsResponse?.data || limitsResponse?.limits || [];

    /**
     * Handle limit type change
     * @param {string} value - Selected limit type
     */
    const handleLimitTypeChange = useCallback((value) => {
        setFormData((prev) => ({ ...prev, limitType: value }));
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
            setFormData((prev) => ({ ...prev, limitAmount: value }));
            setFormError(null);
        }
    }, []);

    /**
     * Handle limit period change
     * @param {string} value - Selected limit period
     */
    const handleLimitPeriodChange = useCallback((value) => {
        setFormData((prev) => ({ ...prev, limitPeriod: value }));
        setFormError(null);
    }, []);

    /**
     * Validate form data before submission
     * @returns {boolean} - True if valid, false otherwise
     */
    const validateForm = useCallback(() => {
        const amount = parseFloat(formData.limitAmount);

        if (!formData.limitAmount || isNaN(amount) || amount <= 0) {
            setFormError("Please enter a valid limit amount greater than 0");
            return false;
        }

        return true;
    }, [formData.limitAmount]);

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
            const errorMessage = err?.data?.message || err?.message || "Failed to add limit. Please try again.";
            setFormError(errorMessage);
            console.error("Error adding limit:", err);
        }
    }, [formData, validateForm, addGamblingLimit]);

    /**
     * Handle limit deletion - calls API to delete limit
     * @param {number|string} limitId - ID of the limit to delete
     */
    const handleDeleteLimit = useCallback(async (limitId) => {
        try {
            await deleteGamblingLimit(limitId).unwrap();
            console.log("Limit deleted successfully:", limitId);
        } catch (err) {
            const errorMessage = err?.data?.message || err?.message || "Failed to delete limit. Please try again.";
            setFormError(errorMessage);
            console.error("Error deleting limit:", err);
        }
    }, [deleteGamblingLimit]);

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
                    <h2 className="card-title">Set Your Gambling Limits</h2>
                    <p className="card-description">
                        Gain control over your play or betting by using loss or wagering limits. These limits allow you to control the maximum loss or wagered amount over a daily, weekly or monthly period. Your limit will apply immediately and will reset when that time is reached. E.g. If you set a $100 daily loss limit at 2pm today, the limit will reset at 2pm tomorrow. Any changes to remove your limits requires a 24-hour cool off period.
                    </p>
                    <p className="card-description" style={{ marginTop: "16px" }}>
                        Further information and details about the limits can be found in <Link to="/responsible-gambling/raypto-smart" className="text-link-bold">Raypto Smart</Link>.
                    </p>

                    <div className="limits-divider" />

                    {/* Form Section */}
                    <div className="limits-form">
                        {/* Limit Type Dropdown */}
                        <div className="form-group">
                            <label className="form-label">Limit Type</label>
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
                                    Limit Amount <span className="required">*</span>
                                </label>
                                <span className="amount-display">
                                    ${formData.limitAmount ? parseFloat(formData.limitAmount).toFixed(2) : "0.00"}
                                </span>
                            </div>
                            <div className="amount-input-wrapper">
                                <input
                                    type="text"
                                    inputMode="decimal"
                                    className="amount-input"
                                    placeholder="0.00"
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
                            <label className="form-label">Limit Period</label>
                            <CustomSelectDropdown
                                options={LIMIT_PERIOD_OPTIONS}
                                value={formData.limitPeriod}
                                onChange={handleLimitPeriodChange}
                                disabled={isSubmitting}
                                className="limits-dropdown"
                            />
                        </div>

                        {/* Error Message
                        {(formError || fetchError) && (
                            <div className="error-message">
                                {formError || fetchError?.data?.message || "An error occurred"}
                            </div>
                        )} */}
                    </div>
                </div>

                {/* Card Footer */}
                <div className="card-footer">
                    <span className="footer-note">
                        Please allow up to 30 seconds for update to take effect.
                    </span>
                    <button
                        className="btn-add-limit"
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                    >
                        {isAddingLimit ? "Adding..." : "Add Limit"}
                    </button>
                </div>
            </div>

            {/* Existing Limits Section */}
            <div className="existing-limits-section">
                {isLoadingLimits || isFetchingLimits ? (
                    <div className="limits-loading">
                        <span>Loading limits...</span>
                    </div>
                ) : limits.length === 0 ? (
                    <div className="no-limits">
                        <div className="no-limits-icon">
                            <svg viewBox="0 0 24 24" fill="currentColor" width="64" height="64">
                                <path d="M4 9h4v11H4V9zm6-5h4v16h-4V4zm6 8h4v8h-4v-8z" fill="#71D200" />
                                <circle cx="20" cy="6" r="3" fill="#71D200" />
                            </svg>
                        </div>
                        <p className="no-limits-text">No limits to show</p>
                    </div>
                ) : (
                    <div className="limits-list">
                        <h3 className="limits-list-title">Your Active Limits</h3>
                        {limits.map((limit) => (
                            <div key={limit.id || limit._id} className="limit-item">
                                <div className="limit-info">
                                    <span className="limit-type">{getLimitTypeLabel(limit.type)} Limit</span>
                                    <span className="limit-details">
                                        ${(limit.amount || 0).toFixed(2)} / {getLimitPeriodLabel(limit.period)}
                                    </span>
                                </div>
                                <button
                                    className="btn-remove-limit"
                                    onClick={() => handleDeleteLimit(limit.id || limit._id)}
                                    disabled={isDeletingLimit}
                                >
                                    {isDeletingLimit ? "Removing..." : "Remove"}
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
