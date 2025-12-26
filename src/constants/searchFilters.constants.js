/**
 * Search Modal Filter Constants
 * 
 * Use these constants for filtering logic instead of translated strings.
 * This ensures filtering works correctly regardless of selected language.
 */

// Category types for sidebar (must match mockData.js categories)
export const CATEGORY_TYPES = {
    CASINO: "Casino",
    NFT: "Nft",
    SPORTS: "Sports",
};

// Subcategory types for casino games (must match mockData.js subcategories)
export const SUBCATEGORY_TYPES = {
    // ALL_GAMES is a special case - shows all games from a category
    ALL_GAMES: "ALL_GAMES",
    // These match the subcategory names in mockData.js
    AK_ORIGINALS: "AK_ORIGINALS",
    SLOTS: "SLOTS",
    GAME_SHOWS: "GAME_SHOWS",
    LIVE_CASINO: "LIVE_CASINO",
    ROULETTE: "ROULETTE",
    BLACKJACK: "BLACKJACK",
    WITH_SIDEBETS: "WITH_SIDEBETS",
    WITH_CHALLENGES: "WITH_CHALLENGES",
    CHALLENGES: "CHALLENGES",
    ROLLERCOASTER: "ROLLERCOASTER",
    BONUS_BATTLES: "BONUS_BATTLES",
};

// Sort options
export const SORT_TYPES = {
    POPULAR: "POPULAR",
    ALPHABETICAL_AZ: "ALPHABETICAL_AZ",
    ALPHABETICAL_ZA: "ALPHABETICAL_ZA",
    NEWEST: "NEWEST",
};

// Provider filter
export const PROVIDER_TYPES = {
    ALL: "ALL",
};

// Translation key mapping for display labels
export const SUBCATEGORY_TRANSLATION_KEYS = {
    [SUBCATEGORY_TYPES.ALL_GAMES]: "navigation.allGames",
    [SUBCATEGORY_TYPES.AK_ORIGINALS]: "navigation.raypto",
    [SUBCATEGORY_TYPES.SLOTS]: "navigation.slots",
    [SUBCATEGORY_TYPES.GAME_SHOWS]: "navigation.shows",
    [SUBCATEGORY_TYPES.LIVE_CASINO]: "navigation.live",
    [SUBCATEGORY_TYPES.WITH_SIDEBETS]: "navigation.sidebets",
    [SUBCATEGORY_TYPES.BONUS_BATTLES]: "navigation.battles",
};

export const SORT_TRANSLATION_KEYS = {
    [SORT_TYPES.POPULAR]: "search.sort.popular",
    [SORT_TYPES.ALPHABETICAL_AZ]: "search.sort.alphabeticalAZ",
    [SORT_TYPES.ALPHABETICAL_ZA]: "search.sort.alphabeticalZA",
    [SORT_TYPES.NEWEST]: "search.sort.newest",
};
