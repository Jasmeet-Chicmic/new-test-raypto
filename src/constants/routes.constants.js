/**
 * Route Constants
 * 
 * Single source of truth for all route paths in the application.
 * Import these constants instead of using hard-coded strings.
 * 
 * @example
 * import { ROUTE_CONSTANTS } from '../constants/routes.constants';
 * navigate(ROUTE_CONSTANTS.CASINO);
 */

export const ROUTE_CONSTANTS = {
    // ============================================================
    // CORE ROUTES
    // ============================================================
    HOME: "/",

    // ============================================================
    // CASINO ROUTES
    // ============================================================
    CASINO: "/casino",
    RAYPTO_ORIGINALS: "/raypto-originals",
    BLACKJACK: "/blackjack",
    BONUS_BATTLES: "/bonus-battles",
    CHALLENGES: "/challenges",
    GAME_SHOWS: "/game-shows",
    LIVE_CASINO: "/live-casino",
    ROLLERCOASTER: "/rollercoaster",
    ROULETTE: "/roulette",
    SLOTS: "/slots",
    WITH_CHALLENGES: "/with-challenges",
    WITH_SIDEBETS: "/with-sidebets",
    CRYPTO_PORTFOLIO: "/crypto-portfolio",
    CLANS: "/clans",

    // Casino Games
    MINES: "/games/casino/mines",
    KENO: "/games/casino/keno",
    DICE: "/games/casino/dice",
    LIMBO: "/games/casino/limbo",
    TOWER: "/games/casino/tower",
    COIN_FLIP: "/games/casino/coin-flip",

    // Alternate Casino Routes
    CASINO1: "/casino1",
    CASINO2: "/casino2",
    CASINO3: "/casino3",
    CASINO4: "/casino4",
    CASINO5: "/casino5",
    CASINO6: "/casino6",
    CASINO8: "/casino8",
    CASINO9: "/casino9",
    CASINO10: "/casino10",
    CASINO11: "/casino11",
    CASINO12: "/casino12",
    CASINO13: "/casino13",
    CASINO14: "/casino14",
    CASINO15: "/casino15",
    CASINO16: "/casino16",
    CASINO17: "/casino17",
    CASINO18: "/casino18",

    // ============================================================
    // NFT ROUTES
    // ============================================================
    NFT: "/nft",
    NFT_MARKETPLACE: "/nft/marketplace",
    NFT_MARKETPLACE_MY_SALES: "/nft/marketplace/my-sales",
    NFT_MARKETPLACE_MY_PURCHASES: "/nft/marketplace/my-purchases",
    NFT_MARKETPLACE_BOX: "/nft/marketplace/box",
    NFT_PORTFOLIO: "/nft/portfolio",
    NFT_MY_LOANS: "/nft/my-loans",
    NFT_EXTERNAL: "/nft/external",
    NFT_LOOTBOXES_PLAY: "/nft/lootboxes/play",
    NFT_LOOTBOXES_MANAGE: "/nft/lootboxes/manage",
    NFT_DETAILS: "/nft/details",
    NFT_DETAILS_ID: "/nft/details/:nftId",
    NFT_ROLLBOT: "/nft/rollbot/:tab",
    NFT_SPORTSBOTS: "/nft/sportsbots/:tab",
    NFT_LOANS: "/nft/loans",
    NFT_LOBBY: "/nft/lobby/:tab",

    // ============================================================
    // SPORTS ROUTES
    // ============================================================
    SPORTS: "/sports",

    // ============================================================
    // MY BETS
    // ============================================================
    MY_BETS: "/my-bets",

    // ============================================================
    // ACCOUNT ROUTES (Protected)
    // ============================================================
    ACCOUNT_PROFILE: "/account/profile",
    ACCOUNT_BALANCES: "/account/balances",
    ACCOUNT_REFERRALS: "/account/referrals/:tab",
    ACCOUNT_DEPOSITS: "/account/deposits/:tab",
    ACCOUNT_WITHDRAWALS: "/account/withdrawals/:tab",
    ACCOUNT_SETTINGS: "/account/settings",

    // ============================================================
    // PROMOTION ROUTES
    // ============================================================
    PROMOTIONS: "/promotions",
    PROMOTIONS_DETAIL: "/promotions/:slug",
    PROMOTIONS_MINES: "/promotions/mines",
    PROMOTIONS_DICE: "/promotions/dice",
    PROMOTIONS_KENO: "/promotions/keno",
    PROMOTIONS_LIMBO: "/promotions/limbo",
    PROMOTIONS_TOWER: "/promotions/tower",

    // ============================================================
    // RESPONSIBLE GAMBLING
    // ============================================================
    RESPONSIBLE_GAMBLING: "/responsible-gambling",
    RESPONSIBLE_GAMBLING_TAB: "/responsible-gambling/:tab",

    // ============================================================
    // BLOG ROUTES
    // ============================================================
    BLOG: "/blog",
    BLOG_DETAIL: "/blog/:slug",

    // ============================================================
    // OTHER ROUTES
    // ============================================================
    LOTTERY: "/lottery",
    JACKPOT: "/jackpot",
    STREAMS: "/streams",
    RACE_25K: "/25k-race",
};

/**
 * Routes that show the Casino navigation tabs
 */
export const CASINO_NAVIGATION_ROUTES = [
    ROUTE_CONSTANTS.CASINO,
    ROUTE_CONSTANTS.RAYPTO_ORIGINALS,
    ROUTE_CONSTANTS.SLOTS,
    ROUTE_CONSTANTS.GAME_SHOWS,
    ROUTE_CONSTANTS.LIVE_CASINO,
    ROUTE_CONSTANTS.WITH_SIDEBETS,
    ROUTE_CONSTANTS.BONUS_BATTLES,
];

/**
 * Game routes for casino games
 */
export const GAME_ROUTES = [
    ROUTE_CONSTANTS.MINES,
    ROUTE_CONSTANTS.KENO,
    ROUTE_CONSTANTS.DICE,
    ROUTE_CONSTANTS.LIMBO,
    ROUTE_CONSTANTS.TOWER,
    ROUTE_CONSTANTS.COIN_FLIP,
];

/**
 * Routes that belong to the Casino section
 * Used to determine when Casino sections should be expanded in sidebar
 */
export const CASINO_SECTION_ROUTES = [
    ROUTE_CONSTANTS.CASINO,
    ROUTE_CONSTANTS.RAYPTO_ORIGINALS,
    ROUTE_CONSTANTS.BONUS_BATTLES,
    ROUTE_CONSTANTS.LIVE_CASINO,
    ROUTE_CONSTANTS.WITH_SIDEBETS,
    ROUTE_CONSTANTS.CASINO8,
    ROUTE_CONSTANTS.CASINO9,
    ROUTE_CONSTANTS.CASINO10,
    ROUTE_CONSTANTS.CASINO11,
    ROUTE_CONSTANTS.CASINO12,
    ROUTE_CONSTANTS.CASINO13,
    ROUTE_CONSTANTS.CASINO14,
    ROUTE_CONSTANTS.CASINO15,
    ROUTE_CONSTANTS.SLOTS,
    ROUTE_CONSTANTS.GAME_SHOWS,
    ROUTE_CONSTANTS.MY_BETS,
];

// @ts-expect-error - import.meta.env is available in Vite but TypeScript types may not be configured
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://api.example.com";

export const SOCKET_EVENTS = {
    CONNECT: "connect",
    DISCONNECT: "disconnect",
};

// Re-export as ROUTES for backward compatibility during migration
export const ROUTES = ROUTE_CONSTANTS;
