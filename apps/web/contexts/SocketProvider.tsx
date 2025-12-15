"use client";
import React, {
  Dispatch,
  SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { io, Socket } from "socket.io-client";
const SocketContext = React.createContext<ISocketContext | null>(null);
interface SocketProviderProps {
  children?: React.ReactNode;
}
interface ISocketContext {
  sendMessage: (msg: string) => any;
  allMsgs: string[];
  setAllMsgs: Dispatch<SetStateAction<string[]>>;
}
export const useSocket = () => {
  const state = useContext(SocketContext);
  if (!state) throw new Error(`state is undefined`);
  return state;
};
export default function SocketProvider({ children }: SocketProviderProps) {
  const [socket, setSocket] = useState<Socket>();
  const [allMsgs, setAllMsgs] = useState<string[]>([]);
  useEffect(() => {
    const socketUrl = process.env.NEXT_PUBLIC_SOCKET_URL;
    if (!socketUrl) {
      throw new Error(
        "Missing required environment variable: NEXT_PUBLIC_SOCKET_URL"
      );
    }

    const _socket = io(socketUrl);
    _socket.on("message-received", onMessageReceived);
    setSocket(_socket);
    return () => {
      socket?.disconnect();
      setSocket(undefined);
      _socket.off("message-received", onMessageReceived);
    };
  }, []);
  const onMessageReceived = (msg: string) => {
    console.log("message received from server", msg);
    msg = JSON.parse(msg).msg;
    setAllMsgs((prev) => [...prev, msg]);
  };
  const sendMessage: ISocketContext["sendMessage"] = useCallback(
    (msg: string) => {
      console.log("send a message", msg);
      console.log(socket);
      if (socket) {
        socket?.emit("event:message", { msg });
      }
    },
    [socket]
  );
  return (
    <SocketContext.Provider value={{ sendMessage, allMsgs, setAllMsgs }}>
      {children}
    </SocketContext.Provider>
  );
}
