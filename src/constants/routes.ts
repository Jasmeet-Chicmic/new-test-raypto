export const ROUTES = {
  CASINO: "/casino",
  MINES: "/games/casino/mines",
  KENO: "/games/casino/keno",
  DICE: "/games/casino/dice",
  LIMBO: "/games/casino/limbo",
  TOWER: "/games/casino/tower",
  COIN_FLIP: "/games/casino/coin-flip",
  RAYPTO_ORIGINALS: "/raypto-originals",
  BONUS_BATTLES: "/bonus-battles",
  LIVE_CASINO: "/live-casino",
  WITH_SIDEBETS: "/with-sidebets",
  SLOTS: "/slots",
  GAME_SHOWS: "/game-shows",
  PROMOTIONS: "/promotions",
  BLOG: "/blog",
  RESPONSIBLE_GAMBLING: "/responsible-gambling",
  PROMOTIONS_MINES: "/promotions/mines",
  PROMOTIONS_DICE: "/promotions/dice",
  PROMOTIONS_KENO: "/promotions/keno",
  PROMOTIONS_LIMBO: "/promotions/limbo",
  PROMOTIONS_TOWER: "/promotions/tower",
  CASINO9: "/casino9",
  CASINO10: "/casino10",
  CASINO11: "/casino11",
  CASINO12: "/casino12",
  CASINO13: "/casino13",
  CASINO14: "/casino14",
  CASINO15: "/casino15",
  CASINO8: "/casino8",
  HOME: "/",
  MY_BETS: "/my-bets",
  // SLOTS: "/slots",
};

export const CASINO_NAVIGATION_ROUTES = [
  ROUTES.CASINO,
  ROUTES.RAYPTO_ORIGINALS,
  ROUTES.SLOTS,
  ROUTES.GAME_SHOWS,
  ROUTES.LIVE_CASINO,
  ROUTES.WITH_SIDEBETS,
  ROUTES.BONUS_BATTLES,
];

export const GAME_ROUTES = [
  ROUTES.MINES,
  ROUTES.KENO,
  ROUTES.DICE,
  ROUTES.LIMBO,
  ROUTES.TOWER,
  ROUTES.COIN_FLIP,
];

// @ts-expect-error - import.meta.env is available in Vite but TypeScript types may not be configured
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://api.example.com";

export const SOCKET_EVENTS = {
  CONNECT: "connect",
  DISCONNECT: "disconnect",
};
