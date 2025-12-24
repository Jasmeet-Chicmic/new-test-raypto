import React, { useState, useCallback, useEffect, useRef } from "react";
import {
    useGetBudgetQuery,
    useSaveBudgetMutation,
} from "../../../../../store/api/responsibleGamblingApi";
import "./BudgetCalculator.css";

// Initial state for budget inputs
const INITIAL_BUDGET_STATE = {
    // Income
    wages: "",
    pensions: "",
    benefits: "",
    otherIncome: "",
    // Expenses
    rent: "",
    utilityBills: "",
    loans: "",
    otherExpenses: "",
};

// ============================================
// MOCK DATA FOR TESTING - Set to false to use real API
// ============================================
const ENABLE_MOCK_DATA = false;

const MOCK_BUDGET_DATA = {
    wages: 2500,
    pensions: 0,
    benefits: 0,
    otherIncome: 150,
    rent: 1200,
    utilityBills: 300,
    loans: 200,
    otherExpenses: 400,
};

// Helper to format currency
const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2
    }).format(amount);
};

/**
 * Reusable Input Component
 * Defined outside to prevent re-renders causing focus loss
 */
const BudgetInput = ({ label, field, value, onInputChange, onAdjustValue }) => {
    const intervalRef = useRef(null);
    const timeoutRef = useRef(null);

    const startAdjusting = (direction) => {
        // Immediate adjustment
        onAdjustValue(field, direction);

        // Delay before continuous adjustment starts
        timeoutRef.current = setTimeout(() => {
            intervalRef.current = setInterval(() => {
                onAdjustValue(field, direction);
            }, 100); // Adjust speed as needed (100ms)
        }, 500); // 500ms delay before repeating
    };

    const stopAdjusting = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        if (intervalRef.current) clearInterval(intervalRef.current);
    };

    return (
        <div className="input-group">
            <div className="label-row">
                <label>{label}</label>
                <span className="value-display">{formatCurrency(value || 0)}</span>
            </div>
            <div className="input-wrapper">
                <input
                    type="text"
                    value={value}
                    onChange={(e) => onInputChange(field, e.target.value)}
                    placeholder="0.00"
                />
                <div className="input-controls">
                    <div className="spin-buttons">
                        <button
                            className="spin-btn up"
                            onMouseDown={() => startAdjusting(1)}
                            onMouseUp={stopAdjusting}
                            onMouseLeave={stopAdjusting}
                            type="button"
                            title="Increase by 0.01"
                        >
                            <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
                                <path d="M7 14l5-5 5 5z" />
                            </svg>
                        </button>
                        <button
                            className="spin-btn down"
                            onMouseDown={() => startAdjusting(-1)}
                            onMouseUp={stopAdjusting}
                            onMouseLeave={stopAdjusting}
                            type="button"
                            title="Decrease by 0.01"
                        >
                            <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
                                <path d="M7 10l5 5 5-5z" />
                            </svg>
                        </button>
                    </div>
                    <span className="currency-symbol">$</span>
                </div>
            </div>
        </div>
    );
};

/**
 * BudgetCalculator Component
 * Allows users to calculate their disposable income by inputting income and expenses.
 * Integrates with RTK Query API for saving/retrieving budget data.
 */
const BudgetCalculator = () => {
    // Form state
    const [budgetData, setBudgetData] = useState(INITIAL_BUDGET_STATE);
    const [totals, setTotals] = useState({
        totalIncome: 0,
        totalExpenses: 0,
        disposableIncome: 0,
    });
    const [isDirty, setIsDirty] = useState(false);
    const [saveStatus, setSaveStatus] = useState(null); // 'saving', 'saved', 'error'

    // RTK Query hooks
    const {
        data: budgetResponse,
        isLoading: isLoadingBudget,
    } = useGetBudgetQuery();

    const [saveBudget, { isLoading: isSaving }] = useSaveBudgetMutation();

    // Initialize form with data from API or Mock
    useEffect(() => {
        const apiData = budgetResponse?.data || null;
        const dataToLoad = ENABLE_MOCK_DATA ? MOCK_BUDGET_DATA : apiData;

        if (dataToLoad && !isDirty) {
            setBudgetData({
                wages: dataToLoad.wages || "",
                pensions: dataToLoad.pensions || "",
                benefits: dataToLoad.benefits || "",
                otherIncome: dataToLoad.otherIncome || "",
                rent: dataToLoad.rent || "",
                utilityBills: dataToLoad.utilityBills || "",
                loans: dataToLoad.loans || "",
                otherExpenses: dataToLoad.otherExpenses || "",
            });
        }
    }, [budgetResponse, isDirty]);

    // Calculate totals whenever budget data changes
    useEffect(() => {
        const parseValue = (val) => parseFloat(val) || 0;

        const totalIncome =
            parseValue(budgetData.wages) +
            parseValue(budgetData.pensions) +
            parseValue(budgetData.benefits) +
            parseValue(budgetData.otherIncome);

        const totalExpenses =
            Math.abs(parseValue(budgetData.rent)) +
            Math.abs(parseValue(budgetData.utilityBills)) +
            Math.abs(parseValue(budgetData.loans)) +
            Math.abs(parseValue(budgetData.otherExpenses));

        setTotals({
            totalIncome,
            totalExpenses,
            disposableIncome: totalIncome - totalExpenses,
        });
    }, [budgetData]);

    /**
     * Handle input change
     * @param {string} field - Field name
     * @param {string} value - Input value
     */
    const handleInputChange = useCallback((field, value) => {
        // Allow numbers, decimal point, and negative sign
        if (value === "" || /^-?\d*\.?\d*$/.test(value)) {
            setBudgetData((prev) => ({ ...prev, [field]: value }));
            setIsDirty(true);
            setSaveStatus(null);
        }
    }, []);

    /**
     * Save budget data
     */
    const handleSave = useCallback(async () => {
        try {
            setSaveStatus('saving');

            // Convert strings to numbers for API
            const payload = Object.keys(budgetData).reduce((acc, key) => {
                acc[key] = parseFloat(budgetData[key]) || 0;
                return acc;
            }, {});

            await saveBudget(payload).unwrap();

            setSaveStatus('saved');
            setIsDirty(false);

            // Reset saved status after 3 seconds
            setTimeout(() => setSaveStatus(null), 3000);
        } catch (err) {
            console.error("Error saving budget:", err);
            setSaveStatus('error');
        }
    }, [budgetData, saveBudget]);

    /**
     * Handle increment/decrement
     * @param {string} field - Field name
     * @param {number} direction - 1 for up, -1 for down
     */
    const handleAdjustValue = useCallback((field, direction) => {
        // Always increment/decrement by 0.01
        const step = 0.01;
        const amount = direction * step;

        setBudgetData((prev) => {
            const currentValue = parseFloat(prev[field]) || 0;
            // Allow negative values and ensure 2 decimal precision
            const newValue = (currentValue + amount).toFixed(2);
            return { ...prev, [field]: newValue };
        });
        setIsDirty(true);
        setSaveStatus(null);
    }, []);

    return (
        <div className="budget-calculator-page">
            {/* Hero Banner */}
            <div className="budget-calculator-hero">
                <div className="hero-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="64" height="64">
                        {/* <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z" fill="#7ac753" opacity="0.5" /> */}
                        <path d="M7 7h2v2H7zm0 4h2v2H7zm0 4h2v2H7zm4-8h2v2h-2zm0 4h2v2h-2zm0 4h2v2h-2zm4-8h2v2h-2zm0 4h2v2h-2zm0 4h2v2h-2z" fill="#7ac753" />
                    </svg>
                </div>
            </div>

            {/* Main Card */}
            <div className="budget-calculator-card">
                <div className="card-content">
                    <h2 className="card-title">Monthly Budget Calculator</h2>
                    <p className="card-description">
                        Your information is confidential and is not visible to Stake.
                    </p>

                    <div className="calculator-grid">
                        {/* Income Column */}
                        <div className="calculator-column">
                            <h3 className="column-title">Income</h3>

                            <BudgetInput
                                label="Wages after deductions"
                                field="wages"
                                value={budgetData.wages}
                                onInputChange={handleInputChange}
                                onAdjustValue={handleAdjustValue}
                            />
                            <BudgetInput
                                label="Pensions"
                                field="pensions"
                                value={budgetData.pensions}
                                onInputChange={handleInputChange}
                                onAdjustValue={handleAdjustValue}
                            />
                            <BudgetInput
                                label="Benefits"
                                field="benefits"
                                value={budgetData.benefits}
                                onInputChange={handleInputChange}
                                onAdjustValue={handleAdjustValue}
                            />
                            <BudgetInput
                                label="Other income"
                                field="otherIncome"
                                value={budgetData.otherIncome}
                                onInputChange={handleInputChange}
                                onAdjustValue={handleAdjustValue}
                            />

                            <div className="total-row">
                                <span className="total-label">Total income</span>
                                <div className="total-value-container">
                                    <span className="total-value">{totals.totalIncome.toFixed(2)}</span>
                                    <span className="currency-badge">$</span>
                                </div>
                            </div>
                        </div>

                        {/* Expenses Column */}
                        <div className="calculator-column">
                            <h3 className="column-title">Expenses</h3>

                            <BudgetInput
                                label="Rent/mortgage"
                                field="rent"
                                value={budgetData.rent}
                                onInputChange={handleInputChange}
                                onAdjustValue={handleAdjustValue}
                            />
                            <BudgetInput
                                label="Utility bills"
                                field="utilityBills"
                                value={budgetData.utilityBills}
                                onInputChange={handleInputChange}
                                onAdjustValue={handleAdjustValue}
                            />
                            <BudgetInput
                                label="Loans/credit"
                                field="loans"
                                value={budgetData.loans}
                                onInputChange={handleInputChange}
                                onAdjustValue={handleAdjustValue}
                            />
                            <BudgetInput
                                label="Other expenses"
                                field="otherExpenses"
                                value={budgetData.otherExpenses}
                                onInputChange={handleInputChange}
                                onAdjustValue={handleAdjustValue}
                            />

                            <div className="total-row">
                                <span className="total-label">Total expenses</span>
                                <div className="total-value-container">
                                    <span className="total-value">{totals.totalExpenses.toFixed(2)}</span>
                                    <span className="currency-badge">$</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Results Section */}
                    <div className="results-section">
                        <div className="disposable-income-card">
                            <h3 className="disposable-title">Disposable income</h3>
                            <div className={`disposable-value ${totals.disposableIncome < 0 ? 'negative' : ''}`}>
                                {totals.disposableIncome < 0 ? '-' : ''}${Math.abs(totals.disposableIncome).toFixed(2)}
                                <span className="currency-badge large">$</span>
                            </div>
                        </div>

                        {totals.disposableIncome < 0 && (
                            <div className="warning-card">
                                <div className="warning-icon">
                                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                                        <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
                                    </svg>
                                </div>
                                <p className="warning-text">
                                    Your monthly expenses exceeds your monthly income. We strongly recommend that you implement and use Safer Gambling Tools.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BudgetCalculator;
