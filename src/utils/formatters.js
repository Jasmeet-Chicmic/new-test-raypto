import IMAGES from "../assets/images";
import {CURRENCY, CURRENCY_INFO} from "../constants/constants";

export const truncateAddress = (address, startLength = 6, endLength = 4) => {
 if (!address) return "";
 if (address.length <= startLength + endLength) return address;
 return `${address.slice(0, startLength)}...${address.slice(-endLength)}`;
};

export const formatNumber = (num, decimals = 2) => {
 if (num === null || num === undefined || isNaN(num)) return "0";

 const absNum = Math.abs(num);

 if (absNum >= 1e9) {
  return (num / 1e9).toFixed(decimals) + "B";
 }
 if (absNum >= 1e6) {
  return (num / 1e6).toFixed(decimals) + "M";
 }
 if (absNum >= 1e3) {
  return (num / 1e3).toFixed(decimals) + "K";
 }

 return num.toFixed(decimals);
};

export const formatCompactNumber = (num, maxDecimals = 8) => {
 if (num === null || num === undefined || isNaN(num)) return "0";

 const absNum = Math.abs(num);

 if (absNum >= 1e9) {
  return (num / 1e9).toFixed(2) + "B";
 }
 if (absNum >= 1e6) {
  return (num / 1e6).toFixed(2) + "M";
 }
 if (absNum >= 1e3) {
  return (num / 1e3).toFixed(2) + "K";
 }

 // For numbers less than 1000, show up to maxDecimals but remove trailing zeros
 const formatted = num.toFixed(maxDecimals);
 return formatted.replace(/\.?0+$/, "");
};

/**
 * Format currency/wallet amount for display
 * Handles large numbers (T, B, M, K suffixes), small decimals, and optional currency symbol
 *
 * @param {number} amount - The amount to format
 * @param {Object} options - Formatting options
 * @param {string} [options.symbol=''] - Currency symbol to prepend (e.g., '$')
 * @param {number} [options.decimals=2] - Number of decimal places for normal numbers
 * @param {number} [options.smallDecimals=8] - Number of decimal places for small numbers
 * @param {boolean} [options.compact=true] - Use compact format (T/B/M/K) for large numbers
 * @param {boolean} [options.trimZeros=false] - Remove trailing zeros
 * @returns {string} Formatted currency string
 *
 * @example
 * formatCurrency(100000062803105.84) // "100.00T"
 * formatCurrency(1500000, { symbol: '$' }) // "$1.50M"
 * formatCurrency(0.000000000011, { smallDecimals: 12 }) // "0.000000000011"
 * formatCurrency(1234.56, { symbol: '$', compact: false }) // "$1234.56"
 */
export const formatCurrency = (amount, options = {}) => {
 const {
  symbol = "",
  decimals = 2,
  smallDecimals = 8,
  compact = true,
  trimZeros = false,
 } = options;

 // Handle null, undefined, NaN
 if (amount === null || amount === undefined || isNaN(amount)) {
  return `${symbol}0.00`;
 }

 const absAmount = Math.abs(amount);
 let formatted;

 if (compact) {
  // Trillion
  if (absAmount >= 1e12) {
   formatted = `${(amount / 1e12).toFixed(decimals)}T`;
  }
  // Billion
  else if (absAmount >= 1e9) {
   formatted = `${(amount / 1e9).toFixed(decimals)}B`;
  }
  // Million
  else if (absAmount >= 1e6) {
   formatted = `${(amount / 1e6).toFixed(decimals)}M`;
  }
  // Thousand (only compact for values >= 10K for better UX)
  else if (absAmount >= 1e4) {
   formatted = `${(amount / 1e3).toFixed(decimals)}K`;
  }
  // Very small numbers (less than 0.01)
  else if (absAmount < 0.01 && absAmount > 0) {
   formatted = amount.toFixed(smallDecimals);
  }
  // Normal numbers
  else {
   formatted = amount.toFixed(decimals);
  }
 } else {
  // Non-compact format
  if (absAmount < 0.01 && absAmount > 0) {
   formatted = amount.toFixed(smallDecimals);
  } else {
   formatted = amount.toFixed(decimals);
  }
 }

 // Trim trailing zeros if requested
 if (trimZeros) {
  formatted = formatted.replace(/\.?0+$/, "");
 }

 return `${symbol}${formatted}`;
};

/**
 * Minimum input value (4 decimal places precision)
 * Values below this will be treated as 0
 */
export const MIN_INPUT_VALUE = 0.0001;

/**
 * Format input value to limit decimal places to a maximum of 4
 * Handles empty strings, leading zeros, and decimal precision
 *
 * @param {string|number} val - The input value to format
 * @returns {string} Formatted value with max 4 decimal places
 *
 * @example
 * formatInputValue("1.123456") // "1.1234"
 * formatInputValue("") // "0"
 * formatInputValue("01.5") // "1.5"
 * formatInputValue(1.123456) // "1.1234"
 * formatInputValue(0.00001) // "0"
 */
export const formatInputValue = (val) => {
 let newValue = val.toString();

 // Handle empty string
 if (newValue === "") {
  return "0";
 }

 // Remove leading zeros (except for "0." pattern)
 if (newValue.length > 1 && newValue.startsWith("0") && newValue[1] !== ".") {
  newValue = newValue.substring(1);
 }

 // Limit to 4 decimal places
 if (newValue.includes(".")) {
  const [integerPart, decimalPart] = newValue.split(".");
  if (decimalPart && decimalPart.length > 4) {
   newValue = `${integerPart}.${decimalPart.substring(0, 4)}`;
  }
 }

 return newValue;
};

/**
 * Format date string to a readable format
 *
 * @param {string} dateString - ISO date string
 * @returns {string} Formatted date string (e.g., "Jan 29, 2026, 01:42 PM")
 */
export const formatDate = (dateString) => {
 if (!dateString) return "-";
 const date = new Date(dateString);
 return date.toLocaleDateString("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
 });
};

/**
 * Format balance to always show full value with thousand separators
 * Used in dropdown lists where users need to see exact amounts
 *
 * @param {number} amount - The amount to format
 * @param {number} [decimals=2] - Number of decimal places
 * @returns {string} Formatted balance string with thousand separators
 *
 * @example
 * formatFullBalance(1039.15) // "1,039.15"
 * formatFullBalance(12345678.90) // "12,345,678.90"
 * formatFullBalance(0.000012, 6) // "0.000012"
 */
export const formatFullBalance = (amount, decimals = 2) => {
 if (amount === null || amount === undefined || isNaN(amount)) {
  return "0.00";
 }

 const absAmount = Math.abs(amount);

 // For very small numbers, use more decimal places
 if (absAmount < 0.01 && absAmount > 0) {
  return amount.toLocaleString("en-US", {
   minimumFractionDigits: 8,
   maximumFractionDigits: 8,
  });
 }

 return amount.toLocaleString("en-US", {
  minimumFractionDigits: decimals,
  maximumFractionDigits: decimals,
 });
};

/**
 * Currency icons mapping
 * Maps CURRENCY constant values to their corresponding icon images
 * Import IMAGES where you use this, or use getCurrencyIcon helper
 */
export const CURRENCY_ICONS = {
 [CURRENCY.ETH]: IMAGES.ethcurrency,
 [CURRENCY.BTC]: IMAGES.bitcoincurrency,
 [CURRENCY.SOL]: IMAGES.solcurrency,
 [CURRENCY.DOGE]: IMAGES.dogecurrency,
 [CURRENCY.TRX]: IMAGES.trxcurrency,
 [CURRENCY.BNB]: IMAGES.bnbcurrency,
};

/**
 * Get currency icon by currency ID
 *
 * @param {number} currencyId - Currency ID from CURRENCY constant
 * @returns {string} Path to the currency icon image
 *
 * @example
 * getCurrencyIcon(CURRENCY.ETH) // returns ETH icon path
 * getCurrencyIcon(1) // returns ETH icon path
 */
export const getCurrencyIcon = (currencyId) => {
 return CURRENCY_ICONS[currencyId] || IMAGES.ethcurrency;
};

/**
 * Get currency label/code by currency ID
 *
 * @param {number} currencyId - Currency ID from CURRENCY constant
 * @returns {string} Currency code (e.g., "ETH", "BTC")
 *
 * @example
 * getCurrencyLabel(CURRENCY.ETH) // "ETH"
 * getCurrencyLabel(2) // "BTC"
 */
export const getCurrencyLabel = (currencyId) => {
 return CURRENCY_INFO[currencyId]?.code || "ETH";
};
