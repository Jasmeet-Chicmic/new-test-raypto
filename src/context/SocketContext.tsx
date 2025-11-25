// @ts-nocheck
import React, { createContext, useContext, useEffect, useState } from "react";
import io from "socket.io-client"; // v2.4.0 default import
import { API_BASE_URL, SOCKET_EVENTS } from "../constants/routes";
import { useAppSelector } from "../store/hooks";

export const SocketContext = createContext({
  socket: null,
});

const useSocket = () => {
  return useContext(SocketContext);
};

export function SocketProvider({ children }) {
  const [socket, setSocket] = useState(null);
  // const token = useAppSelector((state) => state.auth?.token);
  // for testing purpose, using a hardcoded token
  const token =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5MjU1ZGU3NzNjNTRkNTUwM2MzMTU0NCIsInRpbWVzdGFtcCI6MTc2NDA1NjU1MTQwMiwic2Vzc2lvbktleSI6IjJjMWI0NGJiOTRiN2UwNWMwYTI2MGFkZGM4Y2ZmZTc2NjkyNTVkZTc3M2M1NGQ1NTAzYzMxNTQ0IiwiaWF0IjoxNzY0MDU2NTUxfQ.v0ZR1P_gFw4sMVk0gIJBJz1WPsZUPTa2gOw_nAuMbbg";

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
      console.log("Socket connected<><><><><><><>");
    });
    newSocket.on(SOCKET_EVENTS.DISCONNECT, () => {
      // eslint-disable-next-line no-console
      console.log("Socket disconnected");
    });

    return () => {
      newSocket.disconnect();
    };
  }, [token]);

  return <SocketContext.Provider value={{ socket }}>{children}</SocketContext.Provider>;
}

export default useSocket;
