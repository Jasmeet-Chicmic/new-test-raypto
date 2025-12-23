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
        GET_LIMITS: {
            url: `${API_VERSION}/responsible-gambling/limits`,
        },
        ADD_LIMIT: {
            url: `${API_VERSION}/responsible-gambling/limits`,
        },
        DELETE_LIMIT: {
            url: (limitId) => `${API_VERSION}/responsible-gambling/limits/${limitId}`,
        },
    },
};

export const THIRD_PARTY_API_ENDPOINTS = {
    IP_GEOLOCATION: {
        url: "https://ipapi.co/json/",
    },
}