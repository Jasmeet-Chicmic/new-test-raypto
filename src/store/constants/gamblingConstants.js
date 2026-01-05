/**
 * Constants for User Settings / Gambling Limits
 * These match the backend API specifications
 */

// Type of user setting
export const USER_SETTINGS_TYPE = {
 GAMBLING_LIMIT: 1,
};

// Type of gambling limit (loss vs wager)
export const GAMBLING_LIMIT_TYPE = {
 LOSS: 1,
 WAGER: 2,
};

// Period for gambling limit
export const GAMBLING_LIMIT_PERIOD = {
 DAILY: 1,
 WEEKLY: 2,
 MONTHLY: 3,
};

// Currency type - default to USD
export const GAMBLING_LIMIT_CURRENCY = {
 USD: 1,
 EUR: 2,
 GBP: 3,
};

/**
 * Helper functions to map between frontend values and API values
 */

// Map frontend limit type to API limit type
export const mapLimitTypeToApi = (frontendType) => {
 switch (frontendType) {
  case "loss":
   return GAMBLING_LIMIT_TYPE.LOSS;
  case "wager":
   return GAMBLING_LIMIT_TYPE.WAGER;
  default:
   return GAMBLING_LIMIT_TYPE.LOSS;
 }
};

// Map API limit type to frontend limit type
export const mapApiToLimitType = (apiType) => {
 switch (apiType) {
  case GAMBLING_LIMIT_TYPE.LOSS:
   return "loss";
  case GAMBLING_LIMIT_TYPE.WAGER:
   return "wager";
  default:
   return "loss";
 }
};

// Map frontend period to API period
export const mapPeriodToApi = (frontendPeriod) => {
 switch (frontendPeriod) {
  case "day":
   return GAMBLING_LIMIT_PERIOD.DAILY;
  case "week":
   return GAMBLING_LIMIT_PERIOD.WEEKLY;
  case "month":
   return GAMBLING_LIMIT_PERIOD.MONTHLY;
  default:
   return GAMBLING_LIMIT_PERIOD.DAILY;
 }
};

// Map API period to frontend period
export const mapApiToPeriod = (apiPeriod) => {
 switch (apiPeriod) {
  case GAMBLING_LIMIT_PERIOD.DAILY:
   return "day";
  case GAMBLING_LIMIT_PERIOD.WEEKLY:
   return "week";
  case GAMBLING_LIMIT_PERIOD.MONTHLY:
   return "month";
  default:
   return "day";
 }
};
