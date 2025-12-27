// @ts-nocheck
import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import io from "socket.io-client"; // v2.4.0 default import
import { API_BASE_URL, SOCKET_EVENTS } from "../constants/routes.constants";
import { useAppSelector } from "../store/hooks";

export const SocketContext = createContext({
  socket: null,
  joinRoom: null,
  leaveRoom: null,
});

const useSocket = () => {
  return useContext(SocketContext);
};

export function SocketProvider({ children }) {
  const [socket, setSocket] = useState(null);
  const token = useAppSelector((state) => state.auth?.token);
  // for testing purpose, using a hardcoded token


  useEffect(() => {
    if (!token) {
      setSocket((currentSocket) => {
        currentSocket?.disconnect();
        return null;
      });
      return;
    }

    // socket.io v2.4 requires query parameters to be embedded in the URL string
    const socketUrl = `${API_BASE_URL}`;
    const newSocket = io(socketUrl, {
      transports: ["polling", "websocket"],
      autoConnect: true,
      forceNew: true,
      transportOptions: {
        polling: {
          extraHeaders: {
            auth: token,
          },
        },
      },
    });

    setSocket(newSocket);
    console.log("Socket initialized:<><><><><>", newSocket);
    newSocket.on(SOCKET_EVENTS.CONNECT, () => {
      // eslint-disable-next-line no-console
      console.log("Socket connected<><><><><><>");
    });
    newSocket.on(SOCKET_EVENTS.DISCONNECT, () => {
      // eslint-disable-next-line no-console
      console.log("Socket disconnected");
    });

    return () => {
      newSocket.disconnect();
    };
  }, [token]);

  // Auto-reconnect when tab becomes visible again
  useEffect(() => {
    if (!socket || !token) return;

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        console.log("Tab became visible", socket.connected);
        // Check if socket is disconnected
        if (!socket.connected) {
          console.log("Tab became visible and socket is disconnected. Reconnecting...");
          socket.connect();
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [socket, token]);

  /**
   * Join a socket room
   * @param {string} roomId - The room identifier to join
   */
  const joinRoom = useCallback((roomId) => {
    if (!socket || !roomId) {
      console.warn('[Socket] Cannot join room: socket or roomId is missing');
      return;
    }
    // console.log(`[Socket Room] Joining: ${roomId}`);
    socket.emit('joinRoom', { room: roomId });
  }, [socket]);

  /**
   * Leave a socket room
   * @param {string} roomId - The room identifier to leave
   */
  const leaveRoom = useCallback((roomId) => {
    if (!socket || !roomId) {
      console.warn('[Socket] Cannot leave room: socket or roomId is missing');
      return;
    }
    // console.log(`[Socket Room] Leaving: ${roomId}`);
    socket.emit('leaveRoom', { room: roomId });
  }, [socket]);

  return (
    <SocketContext.Provider value={{ socket, joinRoom, leaveRoom }}>
      {children}
    </SocketContext.Provider>
  );
}

export default useSocket;
