export const HTTP_METHODS = {
    GET: "GET",
    POST: "POST",
    PUT: "PUT",
    PATCH: "PATCH",
    DELETE: "DELETE",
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
    GAME_CONFIGS: {
        FETCH_FOR_USER: {
            url: `${API_VERSION}/game-configs/fetch-for-user`,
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
            url: (limitId) => `${API_VERSION}/responsible-gambling/deposit-limits/${limitId}`,
        },
        DELETE_DEPOSIT_LIMIT: {
            url: (limitId) => `${API_VERSION}/responsible-gambling/deposit-limits/${limitId}`,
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
}