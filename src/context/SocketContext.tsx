"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import { io, Socket } from "socket.io-client";

import { chat_service, useAppData } from "./AppContext";

// ================= TYPES =================

interface SocketContextType {
  socket: Socket | null;
  onlineUsers: string[];
}

// ================= CONTEXT =================

const SocketContext = createContext<SocketContextType>({
  socket: null,
  onlineUsers: [],
});

// ================= PROVIDER TYPES =================

interface ProviderProps {
  children: ReactNode;
}

// ================= PROVIDER =================

export const SocketProvider = ({
  children,
}: ProviderProps) => {
  const { user } = useAppData();

  // ================= SOCKET REF =================

  const socketRef = useRef<Socket | null>(null);

  // ================= SOCKET STATE =================

  const [socketInstance, setSocketInstance] =
    useState<Socket | null>(null);

  // ================= ONLINE USERS =================

  const [onlineUsers, setOnlineUsers] = useState<string[]>(
    []
  );

  // ================= SOCKET CONNECTION =================

  useEffect(() => {
    if (!user?._id) return;

    const initializeSocket = async () => {
      const socket = io(chat_service, {
        query: {
          userId: user._id,
        },
      });

      // store in ref
      socketRef.current = socket;

      // expose to app
      setSocketInstance(socket);

      // online users
      socket.on(
        "getOnlineUser",
        (users: string[]) => {
          setOnlineUsers(users);
        }
      );
    };

    initializeSocket();

    // cleanup
    return () => {
      socketRef.current?.disconnect();

      socketRef.current?.off("getOnlineUser");
    };
  }, [user?._id]);

  // ================= PROVIDER =================

  return (
    <SocketContext.Provider
      value={{
        socket: socketInstance,
        onlineUsers,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};

// ================= CUSTOM HOOK =================

export const SocketData = (): SocketContextType => {
  const context = useContext(SocketContext);

  if (!context) {
    throw new Error(
      "SocketData must be used within SocketProvider"
    );
  }

  return context;
};