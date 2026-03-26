'use client';

import {
  revalidateStoreRequestsCount,
  revalidateTransactionRequestsCount,
} from '@/actions/revalidate';
import { createSocketConnection, SocketEvents } from '@/lib/socket';
import type {
  ClientToServerEvents,
  ServerToClientEvents,
  SocketContextValue,
} from '@/types/socket';
import * as React from 'react';
import { Socket } from 'socket.io-client';

const SocketContext = React.createContext<SocketContextValue | undefined>(undefined);

interface SocketProviderProps {
  children: React.ReactNode;
  /**
   * Optional: Custom socket URL
   * Nếu không cung cấp, sẽ dùng NEXT_PUBLIC_SOCKET_URL hoặc NEXT_PUBLIC_API_URL
   */
  socketUrl?: string;
  /**
   * Auto connect khi component mount
   * Default: true
   */
  autoConnect?: boolean;
}

export function SocketProvider({ children, autoConnect = true }: SocketProviderProps) {
  const [socket, setSocket] = React.useState<Socket<
    ServerToClientEvents,
    ClientToServerEvents
  > | null>(null);
  const [isConnected, setIsConnected] = React.useState(false);
  const [isConnecting, setIsConnecting] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  // Initialize socket connection
  React.useEffect(() => {
    let mounted = true;
    let currentSocket: Socket<ServerToClientEvents, ClientToServerEvents> | null = null;

    const initSocket = async () => {
      const newSocket = await createSocketConnection();
      if (!mounted) {
        if (newSocket) newSocket.close();
        return;
      }

      if (!newSocket) {
        setError(new Error('Failed to create socket connection'));
        return;
      }

      currentSocket = newSocket;
      setSocket(newSocket);

      // Connection event handlers
      const onConnect = () => {
        setIsConnected(true);
        setIsConnecting(false);
        setError(null);
        console.log('Socket.IO connected');
      };

      const onDisconnect = (reason: string) => {
        setIsConnected(false);
        setIsConnecting(false);
        console.log('Socket.IO disconnected:', reason);
      };

      const onConnectError = (err: Error) => {
        setIsConnecting(false);
        setError(err);
        console.error('Socket.IO connection error:', err);
      };

      const onReconnect = (attemptNumber: number) => {
        setIsConnected(true);
        setIsConnecting(false);
        setError(null);
        console.log('Socket.IO reconnected after', attemptNumber, 'attempts');
      };

      const onReconnectAttempt = (attemptNumber: number) => {
        setIsConnecting(true);
        console.log('Socket.IO reconnection attempt', attemptNumber);
      };

      const onReconnectError = (err: Error) => {
        console.error('Socket.IO reconnection error:', err);
      };

      const onReconnectFailed = () => {
        setIsConnecting(false);
        setError(new Error('Socket.IO reconnection failed'));
        console.error('Socket.IO reconnection failed');
      };

      // Domain event handlers - trigger server revalidation
      const onUpdateStoreRequest = () => {
        void revalidateStoreRequestsCount();
      };

      const onTransactionCreated = () => {
        void revalidateTransactionRequestsCount();
      };

      const onTransactionApproved = () => {
        void revalidateTransactionRequestsCount();
      };

      const onTransactionRejected = () => {
        void revalidateTransactionRequestsCount();
      };

      // Register connection event listeners
      newSocket.on(SocketEvents.CONNECT, onConnect);
      newSocket.on(SocketEvents.DISCONNECT, onDisconnect);
      newSocket.on(SocketEvents.CONNECT_ERROR, onConnectError);
      newSocket.on(SocketEvents.RECONNECT, onReconnect);
      newSocket.on(SocketEvents.RECONNECT_ATTEMPT, onReconnectAttempt);
      newSocket.on(SocketEvents.RECONNECT_ERROR, onReconnectError);
      newSocket.on(SocketEvents.RECONNECT_FAILED, onReconnectFailed);

      // Register domain event listeners
      newSocket.on(SocketEvents.UPDATE_STORE_REQUEST, onUpdateStoreRequest);
      newSocket.on(SocketEvents.TRANSACTION_CREATED, onTransactionCreated);
      newSocket.on(SocketEvents.TRANSACTION_APPROVED, onTransactionApproved);
      newSocket.on(SocketEvents.TRANSACTION_REJECTED, onTransactionRejected);

      // Auto connect nếu được bật
      if (autoConnect) {
        setIsConnecting(true);
        newSocket.connect();
      }
    };

    initSocket();

    // Cleanup function
    return () => {
      mounted = false;
      if (currentSocket) {
        // Remove all event listeners (removeAllListeners() removes all handlers)
        currentSocket.removeAllListeners();
        currentSocket.disconnect();
        currentSocket.close();
      }
    };
  }, [autoConnect]);

  const connect = React.useCallback(() => {
    if (!socket) return;
    if (isConnected || isConnecting) return;

    setIsConnecting(true);
    setError(null);
    socket.connect();
  }, [socket, isConnected, isConnecting]);

  const disconnect = React.useCallback(() => {
    if (!socket) return;
    socket.disconnect();
  }, [socket]);

  const value: SocketContextValue = React.useMemo(
    () => ({
      socket,
      isConnected,
      isConnecting,
      error,
      connect,
      disconnect,
    }),
    [socket, isConnected, isConnecting, error, connect, disconnect],
  );

  return <SocketContext.Provider value={value}>{children}</SocketContext.Provider>;
}

/**
 * Hook để sử dụng Socket.IO context
 * @throws Error nếu sử dụng ngoài SocketProvider
 */
export function useSocketContext(): SocketContextValue {
  const context = React.useContext(SocketContext);
  if (context === undefined) {
    throw new Error('useSocketContext must be used within a SocketProvider');
  }
  return context;
}
