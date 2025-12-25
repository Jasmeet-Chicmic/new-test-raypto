import AK_ORIGINALS from "../assets/images/AK Originals.svg";
import BONUS_BATTLES from "../assets/images/Bonus_Battle.svg";
import CASINO_IMG from "../assets/images/Frame (9).svg";
import GAME_SHOWS from "../assets/images/Hat.svg";
import LIVE_CASINO from "../assets/images/Live Casino.svg";
import WITH_SIDEBETS from "../assets/images/WithSidebets.svg";

// Translation keys for navigation labels
export const NAV_KEYS = {
 LOBBY: "navigation.lobby",
 RAYPTO: "navigation.raypto",
 SLOTS: "navigation.slots",
 SHOWS: "navigation.shows",
 LIVE: "navigation.live",
 SIDEBETS: "navigation.sidebets",
 BATTLES: "navigation.battles",
};

export const BUTTONS_CASINO = [
 {icon: CASINO_IMG, labelKey: NAV_KEYS.LOBBY, url: "/casino"},
 {icon: AK_ORIGINALS, labelKey: NAV_KEYS.RAYPTO, url: "/raypto-originals"},
 {icon: CASINO_IMG, labelKey: NAV_KEYS.SLOTS, url: "/slots"},
 {icon: GAME_SHOWS, labelKey: NAV_KEYS.SHOWS, url: "/game-shows"},
 {icon: LIVE_CASINO, labelKey: NAV_KEYS.LIVE, url: "/live-casino"},
 {icon: WITH_SIDEBETS, labelKey: NAV_KEYS.SIDEBETS, url: "/with-sidebets"},
 {icon: BONUS_BATTLES, labelKey: NAV_KEYS.BATTLES, url: "/bonus-battles"},
];

export const BUTTONS_NFT = [
 {labelKey: NAV_KEYS.LOBBY, url: "/casino"},
 {labelKey: NAV_KEYS.RAYPTO, url: "/raypto-originals"},
 {labelKey: NAV_KEYS.SLOTS, url: "/slots"},
 {labelKey: NAV_KEYS.SHOWS, url: "/game-shows"},
 {labelKey: NAV_KEYS.LIVE, url: "/live-casino"},
 {labelKey: NAV_KEYS.SIDEBETS, url: "/with-sidebets"},
 {labelKey: NAV_KEYS.BATTLES, url: "/bonus-battles"},
];

// Helper function to get label from translation key
export const getLabelFromKey = (t, labelKey) => {
 return t(labelKey);
};

// Legacy export for backward compatibility
// This maps URLs to their English label keys for components that still use it
export const NAVIGATION_LABEL_MAP = {
 "/casino": "Lobby",
 "/raypto-originals": "Raypto",
 "/slots": "Slots",
 "/game-shows": "Shows",
 "/live-casino": "Live",
 "/with-sidebets": "Sidebets",
 "/bonus-battles": "Battles",
};
