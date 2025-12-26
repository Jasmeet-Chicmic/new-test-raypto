import AK_ORIGINALS from "../assets/images/AK Originals.svg";
import BONUS_BATTLES from "../assets/images/Bonus_Battle.svg";
import CASINO_IMG from "../assets/images/Frame (9).svg";
import GAME_SHOWS from "../assets/images/Hat.svg";
import LIVE_CASINO from "../assets/images/Live Casino.svg";
import WITH_SIDEBETS from "../assets/images/WithSidebets.svg";
import { ROUTE_CONSTANTS } from "./routes.constants";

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
    { icon: CASINO_IMG, labelKey: NAV_KEYS.LOBBY, url: ROUTE_CONSTANTS.CASINO },
    { icon: AK_ORIGINALS, labelKey: NAV_KEYS.RAYPTO, url: ROUTE_CONSTANTS.RAYPTO_ORIGINALS },
    { icon: CASINO_IMG, labelKey: NAV_KEYS.SLOTS, url: ROUTE_CONSTANTS.SLOTS },
    { icon: GAME_SHOWS, labelKey: NAV_KEYS.SHOWS, url: ROUTE_CONSTANTS.GAME_SHOWS },
    { icon: LIVE_CASINO, labelKey: NAV_KEYS.LIVE, url: ROUTE_CONSTANTS.LIVE_CASINO },
    { icon: WITH_SIDEBETS, labelKey: NAV_KEYS.SIDEBETS, url: ROUTE_CONSTANTS.WITH_SIDEBETS },
    { icon: BONUS_BATTLES, labelKey: NAV_KEYS.BATTLES, url: ROUTE_CONSTANTS.BONUS_BATTLES },
];

export const BUTTONS_NFT = [
    { labelKey: NAV_KEYS.LOBBY, url: ROUTE_CONSTANTS.CASINO },
    { labelKey: NAV_KEYS.RAYPTO, url: ROUTE_CONSTANTS.RAYPTO_ORIGINALS },
    { labelKey: NAV_KEYS.SLOTS, url: ROUTE_CONSTANTS.SLOTS },
    { labelKey: NAV_KEYS.SHOWS, url: ROUTE_CONSTANTS.GAME_SHOWS },
    { labelKey: NAV_KEYS.LIVE, url: ROUTE_CONSTANTS.LIVE_CASINO },
    { labelKey: NAV_KEYS.SIDEBETS, url: ROUTE_CONSTANTS.WITH_SIDEBETS },
    { labelKey: NAV_KEYS.BATTLES, url: ROUTE_CONSTANTS.BONUS_BATTLES },
];

// Helper function to get label from translation key
export const getLabelFromKey = (t, labelKey) => {
    return t(labelKey);
};

// Legacy export for backward compatibility
// This maps URLs to their English label keys for components that still use it
export const NAVIGATION_LABEL_MAP = {
    [ROUTE_CONSTANTS.CASINO]: "Lobby",
    [ROUTE_CONSTANTS.RAYPTO_ORIGINALS]: "Raypto",
    [ROUTE_CONSTANTS.SLOTS]: "Slots",
    [ROUTE_CONSTANTS.GAME_SHOWS]: "Shows",
    [ROUTE_CONSTANTS.LIVE_CASINO]: "Live",
    [ROUTE_CONSTANTS.WITH_SIDEBETS]: "Sidebets",
    [ROUTE_CONSTANTS.BONUS_BATTLES]: "Battles",
};
