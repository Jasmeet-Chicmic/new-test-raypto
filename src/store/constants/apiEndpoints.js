export const HTTP_METHODS = {
 GET: "GET",
 POST: "POST",
 PUT: "PUT",
 PATCH: "PATCH",
 DELETE: "DELETE",
};

// OTP Types for 2FA verification
export const OTP_TYPE = {
 AUTHENTICATOR: 1,
 BACKUP_CODE: 2,
};

const API_VERSION = "v1";
export const API_ENDPOINTS = {
 AUTH: {
  LOGIN: {
   url: `${API_VERSION}/user/login`,
  },
  LOGOUT: {
   url: `${API_VERSION}/user/logout`,
  },
  CURRENT_USER: {
   url: `${API_VERSION}/user/me`,
  },
  VERIFY_OTP: {
   url: `${API_VERSION}/user/verify-otp`,
  },
 },
 USER: {
  PROFILE: {
   url: `${API_VERSION}/user/profile`,
  },
  UPDATE_PROFILE: {
   url: `${API_VERSION}/user/update-profile`,
  },
  GET_USERS: {
   url: `${API_VERSION}/user`,
  },
  TOGGLE_TWO_FACTOR: {
   url: `${API_VERSION}/user/toggle-two-factor-authentication`,
  },
  VERIFY_TWO_FACTOR: {
   url: `${API_VERSION}/user/verify-and-enable-two-factor-authentication`,
  },
  REGENERATE_BACKUP_CODES: {
   url: `${API_VERSION}/user/regenerate-backup-codes`,
  },
  SEND_VERIFY_EMAIL: {
   url: `${API_VERSION}/user/send-verify-email`,
  },
  VERIFY_EMAIL: {
   url: `${API_VERSION}/user/verify-email`,
  },
  REFERRED_USERS: {
   url: `${API_VERSION}/user/referred-users`,
  },
  REFERRED_USERS_STATS: {
   url: `${API_VERSION}/user/referred-users/stats`,
  },
  PAUSE_ACCOUNT: {
   url: `${API_VERSION}/user/pause-account`,
  },
  LOGIN_HISTORY: {
   url: `${API_VERSION}/user/login-history`,
  },
 },
 CHAT: {
  CHAT_ROOMS: {
   url: `${API_VERSION}/chat/rooms`,
  },
  MESSAGES: {
   url: `${API_VERSION}/chat`,
  },
 },
 GAMES: {
  BETS_HISTORY: {
   url: `${API_VERSION}/games/bets-history`,
  },
 },
 BONUS: {
  SLIDES_FETCH_FOR_USER: {
   url: `${API_VERSION}/bonus/slides/fetch-for-user`,
  },
  CLAIM: {
   url: `${API_VERSION}/bonus/claim`,
  },
 },
 CONFIG: {
  FETCH_FOR_USER: {
   url: `${API_VERSION}/config/fetch-for-user`,
  },
 },
 GAME_CONFIGS: {
  FETCH_FOR_USER: {
   url: `${API_VERSION}/game-configs/fetch-for-user`,
  },
  LIST_FOR_USER: {
   url: `${API_VERSION}/game-configs/list-for-user`,
  },
 },
 RESPONSIBLE_GAMBLING: {
  // Gambling Limits
  GET_LIMITS: {
   url: `${API_VERSION}/responsible-gambling/limits`,
  },
  ADD_LIMIT: {
   url: `${API_VERSION}/responsible-gambling/limits`,
  },
  DELETE_LIMIT: {
   url: (limitId) => `${API_VERSION}/responsible-gambling/limits/${limitId}`,
  },
  // Deposit Limits
  GET_DEPOSIT_LIMITS: {
   url: `${API_VERSION}/responsible-gambling/deposit-limits`,
  },
  ADD_DEPOSIT_LIMIT: {
   url: `${API_VERSION}/responsible-gambling/deposit-limits`,
  },
  UPDATE_DEPOSIT_LIMIT: {
   url: (limitId) =>
    `${API_VERSION}/responsible-gambling/deposit-limits/${limitId}`,
  },
  DELETE_DEPOSIT_LIMIT: {
   url: (limitId) =>
    `${API_VERSION}/responsible-gambling/deposit-limits/${limitId}`,
  },
  // Self Assessment
  GET_SELF_ASSESSMENT: {
   url: `${API_VERSION}/responsible-gambling/self-assessment`,
  },
  SUBMIT_SELF_ASSESSMENT: {
   url: `${API_VERSION}/responsible-gambling/self-assessment`,
  },
  // Budget Calculator
  GET_BUDGET: {
   url: `${API_VERSION}/responsible-gambling/budget`,
  },
  SAVE_BUDGET: {
   url: `${API_VERSION}/responsible-gambling/budget`,
  },
 },
};

export const THIRD_PARTY_API_ENDPOINTS = {
 IP_GEOLOCATION: {
  url: "https://ipapi.co/json/",
 },
};
