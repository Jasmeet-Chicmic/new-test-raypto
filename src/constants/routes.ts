export const ROUTES = {
  CASINO: "/casino",
  MINES: "/games/casino/mines",
  KENO: "/games/casino/keno",
};

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://api.example.com";

export const SOCKET_EVENTS = {
  CONNECT: "connect",
  DISCONNECT: "disconnect",
};
