export const ROUTES = {
  CASINO: "/casino",
  MINES: "/games/casino/mines",
  KENO: "/games/casino/keno",
  DICE: "/games/casino/dice",
  LIMBO: "/games/casino/limbo",
  RAYPTO_ORIGINALS: "/raypto-originals",
  BONUS_BATTLES: "/bonus-battles",
  LIVE_CASINO: "/live-casino",
  WITH_SIDEBETS: "/with-sidebets",
  SLOTS: "/slots",
  GAME_SHOWS: "/game-shows",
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

// @ts-expect-error - import.meta.env is available in Vite but TypeScript types may not be configured
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://api.example.com";

export const SOCKET_EVENTS = {
  CONNECT: "connect",
  DISCONNECT: "disconnect",
};
