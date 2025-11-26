export const ROUTES = {
  CASINO: "/casino",
  MINES: "/games/casino/mines",
  KENO: "/games/casino/keno",
  DICE: "/games/casino/dice",
  LIMBO: "/games/casino/limbo",
};

const env = (import.meta as ImportMeta & { env: Record<string, string | undefined> }).env;

export const API_BASE_URL = env.VITE_API_BASE_URL || "https://api.example.com";

export const SOCKET_EVENTS = {
  CONNECT: "connect",
  DISCONNECT: "disconnect",
};
