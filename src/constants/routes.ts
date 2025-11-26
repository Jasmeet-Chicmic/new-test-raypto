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
};

const env = (import.meta as ImportMeta & { env: Record<string, string | undefined> }).env;

export const API_BASE_URL = env.VITE_API_BASE_URL || "https://api.example.com";

export const SOCKET_EVENTS = {
  CONNECT: "connect",
  DISCONNECT: "disconnect",
};
