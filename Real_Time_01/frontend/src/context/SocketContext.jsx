// ---- WebSocket connection lives here, created ONCE per login session ----
// Every component that needs live updates just calls useSocket() instead of
// each creating its own connection (which would waste connections and
// duplicate events).
import { createContext, useContext, useEffect, useState } from "react";
import { io } from "socket.io-client";
import { useAuth } from "./AuthContext";

const SocketContext = createContext(null);

export function SocketProvider({ children }) {
  const { token } = useAuth();
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    if (!token) {
      setSocket(null);
      return;
    }

    // Same JWT used for Axios is reused here — one login, two protocols.
    const s = io("/", { auth: { token }, path: "/socket.io" });

    s.on("connect", () => console.log("[socket] connected", s.id));
    s.on("connect_error", (err) => console.error("[socket] connect_error", err.message));

    setSocket(s);

    return () => s.disconnect(); // clean up when token changes or app unmounts
  }, [token]);

  return <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>;
}

export function useSocket() {
  return useContext(SocketContext);
}
