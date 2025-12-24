import React, { useState, useCallback, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import Modal from "../../../../Modals/Modal";
import CustomSelectDropdown from "../../../../Common/Dropdowns/CustomSelectDropdown";
import {
    useGetDepositLimitsQuery,
    useAddDepositLimitMutation,
    useUpdateDepositLimitMutation,
    useDeleteDepositLimitMutation,
} from "../../../../../store/api/responsibleGamblingApi";
import "./DepositLimits.css";

// Constants for dropdown options
const LIMIT_PERIOD_OPTIONS = [
    { value: "daily", label: "Daily" },
    { value: "weekly", label: "Weekly" },
    { value: "monthly", label: "Monthly" },
];

// Initial form state
const INITIAL_FORM_STATE = {
    limitPeriod: "daily",
    limitAmount: "",
};

/**
 * DepositLimits Component
 * Allows users to set deposit limits on their account.
 * Integrates with RTK Query API for data management.
 */
const DepositLimits = () => {
    // Modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [editingLimitId, setEditingLimitId] = useState(null);

    // Form state
    const [formData, setFormData] = useState(INITIAL_FORM_STATE);

    // Dropdown menu state
    const [openDropdownId, setOpenDropdownId] = useState(null);
    const dropdownRef = useRef(null);

    // Local error state
    const [formError, setFormError] = useState(null);

    // RTK Query hooks
    const {
        data: limitsResponse,
        isLoading: isLoadingLimits,
        isFetching: isFetchingLimits,
    } = useGetDepositLimitsQuery();

    const [addDepositLimit, { isLoading: isAddingLimit }] = useAddDepositLimitMutation();
    const [updateDepositLimit, { isLoading: isUpdatingLimit }] = useUpdateDepositLimitMutation();
    const [deleteDepositLimit, { isLoading: isDeletingLimit }] = useDeleteDepositLimitMutation();

    // Extract limits from API response
    const limits = limitsResponse?.data || limitsResponse?.limits || [];

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setOpenDropdownId(null);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    /**
     * Open modal for adding a new limit
     */
    const handleOpenAddModal = useCallback(() => {
        setFormData(INITIAL_FORM_STATE);
        setIsEditMode(false);
        setEditingLimitId(null);
        setFormError(null);
        setIsModalOpen(true);
    }, []);

    /**
     * Open modal for editing an existing limit
     * @param {Object} limit - The limit to edit
     */
    const handleOpenEditModal = useCallback((limit) => {
        setFormData({
            limitPeriod: limit.period || "daily",
            limitAmount: (limit.amount || 0).toString(),
        });
        setIsEditMode(true);
        setEditingLimitId(limit.id || limit._id);
        setFormError(null);
        setOpenDropdownId(null);
        setIsModalOpen(true);
    }, []);

    /**
     * Close modal
     */
    const handleCloseModal = useCallback(() => {
        setIsModalOpen(false);
        setFormData(INITIAL_FORM_STATE);
        setFormError(null);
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
     * Handle form submission - calls API to add or update limit
     */
    const handleSubmit = useCallback(async () => {
        if (!validateForm()) return;

        setFormError(null);

        try {
            const payload = {
                period: formData.limitPeriod,
                amount: parseFloat(formData.limitAmount),
            };

            if (isEditMode && editingLimitId) {
                await updateDepositLimit({ id: editingLimitId, ...payload }).unwrap();
                console.log("Limit updated successfully");
            } else {
                await addDepositLimit(payload).unwrap();
                console.log("Limit added successfully");
            }

            handleCloseModal();
        } catch (err) {
            const errorMessage = err?.data?.message || err?.message || "Failed to save limit. Please try again.";
            setFormError(errorMessage);
            console.error("Error saving limit:", err);
        }
    }, [formData, validateForm, isEditMode, editingLimitId, addDepositLimit, updateDepositLimit, handleCloseModal]);

    /**
     * Handle limit deletion
     * @param {number|string} limitId - ID of the limit to delete
     */
    const handleDeleteLimit = useCallback(async (limitId) => {
        try {
            await deleteDepositLimit(limitId).unwrap();
            setOpenDropdownId(null);
            console.log("Limit deleted successfully:", limitId);
        } catch (err) {
            console.error("Error deleting limit:", err);
        }
    }, [deleteDepositLimit]);

    /**
     * Toggle dropdown menu for a specific limit
     * @param {number|string} limitId - ID of the limit
     */
    const toggleDropdown = useCallback((limitId) => {
        setOpenDropdownId((prev) => (prev === limitId ? null : limitId));
    }, []);

    /**
     * Get display label for limit period
     * @param {string} period - Limit period value
     * @returns {string} - Display label
     */
    const getLimitPeriodLabel = (period) => {
        const option = LIMIT_PERIOD_OPTIONS.find((opt) => opt.value === period);
        return option ? option.label : period;
    };

    /**
     * Format date for display
     * @param {string} dateString - ISO date string
     * @returns {string} - Formatted date
     */
    const formatResetDate = (dateString) => {
        if (!dateString) return "-";
        const date = new Date(dateString);
        return date.toLocaleString("en-US", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
            month: "2-digit",
            day: "2-digit",
            year: "numeric",
        });
    };

    /**
     * Calculate progress percentage
     * @param {number} used - Amount used
     * @param {number} total - Total limit
     * @returns {number} - Percentage
     */
    const calculateProgress = (used, total) => {
        if (!total || total === 0) return 0;
        return Math.min(100, ((used || 0) / total) * 100);
    };

    // Check if any operation is in progress
    const isSubmitting = isAddingLimit || isUpdatingLimit || isDeletingLimit;

    return (
        <div className="deposit-limits-page">
            {/* Hero Banner */}
            <div className="deposit-limits-hero">
                <div className="hero-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="64" height="64">
                        {/* <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="#7ac753" opacity="0.5" /> */}
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10" fill="none" stroke="#7ac753" strokeWidth="3" strokeLinecap="round" />
                        <path d="M12 6v6l4 2" fill="none" stroke="#7ac753" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                </div>
            </div>

            {/* Main Card */}
            <div className="deposit-limits-card">
                <div className="card-content">
                    <h2 className="card-title">Set Your Deposit Limits</h2>
                    <p className="card-description">
                        Stay in control by setting a deposit limit—the maximum amount you can add to your account within a set time period. For example, if you set a daily limit and make your deposit at 2:45 PM, your limit will reset at 2:45 PM the next day.
                    </p>
                    <p className="card-description">
                        If you deposit more than your limit, the extra amount will be withheld and only released when your limit resets.
                    </p>
                    <p className="card-description">
                        To increase or remove your limit, a 24-hour waiting period applies before the change takes effect. Learn more in <Link to="/responsible-gambling/raypto-smart" className="text-link-bold">Raypto Smart</Link>.
                    </p>

                    {/* Your Deposit Limits Section */}
                    <div className="limits-section">
                        <div className="limits-header">
                            <h3 className="limits-title">Your Deposit Limits</h3>
                            <button className="btn-add-limit" onClick={handleOpenAddModal}>
                                Add Limit
                            </button>
                        </div>

                        {/* Limits Table */}
                        <div className="limits-table-container">
                            <table className="limits-table">
                                <thead>
                                    <tr>
                                        <th>Amount</th>
                                        <th>Progress</th>
                                        <th>Period</th>
                                        <th>Resets at</th>
                                        <th>
                                            Withholding
                                            <span className="info-icon" title="Amount withheld when limit is exceeded">
                                                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
                                                </svg>
                                            </span>
                                        </th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {isLoadingLimits || isFetchingLimits ? (
                                        <tr>
                                            <td colSpan="6" className="loading-cell">
                                                Loading limits...
                                            </td>
                                        </tr>
                                    ) : limits.length === 0 ? (
                                        <tr>
                                            <td colSpan="6" className="empty-cell">
                                                You have no limits set
                                            </td>
                                        </tr>
                                    ) : (
                                        limits.map((limit) => {
                                            const limitId = limit.id || limit._id;
                                            const progress = calculateProgress(limit.used, limit.amount);
                                            const remaining = (limit.amount || 0) - (limit.used || 0);

                                            return (
                                                <tr key={limitId}>
                                                    {/* Amount */}
                                                    <td>
                                                        <span className="amount-value">
                                                            ${(limit.amount || 0).toFixed(2)}
                                                            <span className="currency-badge">$</span>
                                                        </span>
                                                    </td>

                                                    {/* Progress */}
                                                    <td>
                                                        <div className="progress-cell">
                                                            <span className="progress-text">
                                                                ${remaining.toFixed(2)}
                                                                <span className="currency-badge small">$</span>
                                                                <span className="left-text">left</span>
                                                            </span>
                                                            <div className="progress-bar-container">
                                                                <div
                                                                    className="progress-bar"
                                                                    style={{ width: `${progress}%` }}
                                                                />
                                                            </div>
                                                            <span className="progress-percent">{progress.toFixed(2)}%</span>
                                                        </div>
                                                    </td>

                                                    {/* Period */}
                                                    <td>{getLimitPeriodLabel(limit.period)}</td>

                                                    {/* Resets at */}
                                                    <td>{formatResetDate(limit.resetsAt)}</td>

                                                    {/* Withholding */}
                                                    <td>
                                                        <span className="amount-value">
                                                            ${(limit.withholding || 0).toFixed(2)}
                                                            <span className="currency-badge">$</span>
                                                        </span>
                                                    </td>

                                                    {/* Actions */}
                                                    <td className="actions-cell" ref={openDropdownId === limitId ? dropdownRef : null}>
                                                        <button
                                                            className="btn-more"
                                                            onClick={() => toggleDropdown(limitId)}
                                                        >
                                                            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                                                                <path d="M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                                                            </svg>
                                                        </button>

                                                        {openDropdownId === limitId && (
                                                            <div className="dropdown-menu">
                                                                <button
                                                                    className="dropdown-item"
                                                                    onClick={() => handleOpenEditModal(limit)}
                                                                >
                                                                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                                                                        <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                                                                    </svg>
                                                                    Edit
                                                                </button>
                                                                <button
                                                                    className="dropdown-item delete"
                                                                    onClick={() => handleDeleteLimit(limitId)}
                                                                >
                                                                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                                                                        <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
                                                                    </svg>
                                                                    Delete
                                                                </button>
                                                            </div>
                                                        )}
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            {/* Add/Edit Limit Modal */}
            <Modal isOpen={isModalOpen} onClose={handleCloseModal} maxWidth={420}>
                <div className="limit-modal">
                    <div className="modal-header">
                        <div className="modal-title">
                            <span className="modal-icon">
                                {isEditMode ? (
                                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                                        <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                                    </svg>
                                ) : (
                                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" opacity="0.3" />
                                        <path d="M12 6v6l4 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    </svg>
                                )}
                            </span>
                            {isEditMode ? "Edit Limit" : "Add Limit"}
                        </div>
                        <button className="modal-close" onClick={handleCloseModal}>
                            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                            </svg>
                        </button>
                    </div>

                    <div className="modal-body">
                        {/* Limit Period */}
                        <div className="form-group">
                            <label className="form-label">Limit Period</label>
                            <CustomSelectDropdown
                                options={LIMIT_PERIOD_OPTIONS}
                                value={formData.limitPeriod}
                                onChange={handleLimitPeriodChange}
                                disabled={isSubmitting}
                                className="modal-dropdown"
                            />
                        </div>

                        {/* Limit Amount */}
                        <div className="form-group">
                            <label className="form-label">
                                Limit Amount <span className="required">*</span>
                            </label>
                            <div className="amount-input-wrapper">
                                <input
                                    type="text"
                                    inputMode="decimal"
                                    className="amount-input"
                                    placeholder="0"
                                    value={formData.limitAmount}
                                    onChange={handleLimitAmountChange}
                                    disabled={isSubmitting}
                                />
                                <div className="currency-icon">
                                    <span className="dollar-sign">$</span>
                                </div>
                            </div>
                        </div>

                        {/* Error Message */}
                        {formError && (
                            <div className="error-message">
                                {formError}
                            </div>
                        )}

                        <p className="modal-note">
                            Please allow for up to 30 seconds for the update to take effect.
                        </p>
                    </div>

                    <div className="modal-footer">
                        <button
                            className="btn-submit"
                            onClick={handleSubmit}
                            disabled={isSubmitting}
                        >
                            {isSubmitting
                                ? "Processing..."
                                : isEditMode
                                    ? "Update"
                                    : "Add Limit"
                            }
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default DepositLimits;
