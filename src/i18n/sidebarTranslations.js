// Mapping of sidebar text to translation keys
// This allows dynamic translation of sidebar menu items
export const SIDEBAR_TRANSLATION_KEYS = {
 // Main menu items
 Casino: "sidebar.casino",
 Sports: "sidebar.sports",
 Promotions: "sidebar.promotions",
 Blog: "sidebar.blog",
 "Responsible Gambling": "sidebar.responsibleGambling",
 "VIP Club": "sidebar.vipClub",

 // Casino dropdown options
 Favourites: "sidebar.favourites",
 Recent: "sidebar.recent",
 Challenges: "sidebar.challenges",
 "My Bets": "sidebar.myBets",

 // Game category
 "Game category": "sidebar.gameCategory",
 Slots: "sidebar.slots",
 Table: "sidebar.table",
 Live: "sidebar.live",
 Lottery: "sidebar.lottery",
 "NFT & Tokenized": "sidebar.nftTokenized",
 "Crash & Instant Win": "sidebar.crashInstantWin",
 "Predictive Markets": "sidebar.predictiveMarkets",

 // Other menu items
 Sponsorships: "sidebar.sponsorships",
 Forum: "sidebar.forum",
 "Live Support": "sidebar.liveSupport",
};

/**
 * Get the translation key for a sidebar text
 * @param {string} text - The original text from SECTIONS
 * @returns {string} - The translation key or the original text if not found
 */
export const getTranslationKey = (text) => {
 return SIDEBAR_TRANSLATION_KEYS[text] || text;
};
