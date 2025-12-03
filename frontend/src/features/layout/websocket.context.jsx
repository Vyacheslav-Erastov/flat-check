import { useContext, createContext, useEffect } from "react";
import useWebSocket from "react-use-websocket";
import { ws_path } from "@api/main";
import { useAuth } from ".";
import { $notifications, setNotifications } from "@store/notifications";
import { useStore } from "@nanostores/react";

const WebSocketContext = createContext();

export const WebSocketProvider = ({ children }) => {
  const auth = useAuth();
  const notifications = useStore($notifications);
  const { sendMessage, lastMessage, readyState } = useWebSocket(
    `${ws_path}/${auth.token}`,
    {
      reconnectAttempts: 10,
      reconnectInterval: 3000,
      shouldReconnect: (closeEvent) => true,
    }
  );
  useEffect(() => {
    if (lastMessage === null) return;
    const data = JSON.parse(lastMessage.data);
    console.log(data);
  }, [lastMessage]);

  return (
    <WebSocketContext.Provider value={{ sendMessage, lastMessage, readyState }}>
      {children}
    </WebSocketContext.Provider>
  );
};

export const useCustomWebSocket = () => {
  return useContext(WebSocketContext);
};
