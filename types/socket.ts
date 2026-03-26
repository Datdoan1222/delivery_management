import { Socket } from 'socket.io-client';

/**
 * Socket.IO event types
 * Định nghĩa các event types cho Socket.IO
 */
export interface ServerToClientEvents {
  // Domain events - trigger server revalidation
  'update-store-request': () => void;
  'transaction.created': () => void;
  'transaction.approved': () => void;
  'transaction.rejected': () => void;
  // Allow other events
  [key: string]: (...args: any[]) => void;
}

export interface ClientToServerEvents {
  // Ví dụ: các events gửi lên server
  // joinRoom: (roomId: string) => void;
  // leaveRoom: (roomId: string) => void;
  // sendMessage: (data: { roomId: string; message: string }) => void;
  [key: string]: (...args: any[]) => void;
}

export interface SocketContextValue {
  socket: Socket<ServerToClientEvents, ClientToServerEvents> | null;
  isConnected: boolean;
  isConnecting: boolean;
  error: Error | null;
  connect: () => void;
  disconnect: () => void;
}
