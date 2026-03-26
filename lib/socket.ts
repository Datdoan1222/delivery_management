import { getSocketToken } from '@/actions/auth';
import { ClientToServerEvents, ServerToClientEvents } from '@/types/socket';
import { io, Socket } from 'socket.io-client';

/**
 * Get access token from server action (client-side)
 * Vì accessToken là httpOnly cookie, chúng ta cần lấy từ server action
 */
async function getAccessToken(): Promise<string | null> {
  if (typeof window === 'undefined') return null;

  try {
    // Import server action dynamically
    return await getSocketToken();
  } catch (error) {
    console.error('Failed to get socket token:', error);
    return null;
  }
}

/**
 * Create Socket.IO connection
 * Tạo kết nối Socket.IO với authentication và cấu hình tối ưu
 */
export async function createSocketConnection(): Promise<Socket<
  ServerToClientEvents,
  ClientToServerEvents
> | null> {
  // Chỉ chạy ở client-side
  if (typeof window === 'undefined') return null;

  const baseUrl = process.env.NEXT_PUBLIC_SOCKET_URL || process.env.NEXT_PUBLIC_API_URL;

  if (!baseUrl) {
    console.warn('Socket.IO URL not configured. Set NEXT_PUBLIC_SOCKET_URL or NEXT_PUBLIC_API_URL');
    return null;
  }

  // Connect to /admin namespace
  const socketUrl = `${baseUrl}/admin`;

  // Lấy access token để authenticate (từ API route)
  const token = await getAccessToken();

  const socket = io(socketUrl, {
    // Authentication với token
    auth: token
      ? {
          token,
        }
      : undefined,
    // Transport options
    transports: ['websocket', 'polling'], // Fallback to polling nếu websocket không khả dụng
    // Reconnection settings
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    // Timeout settings
    timeout: 20000,
    // Auto connect
    autoConnect: false, // Sẽ connect thủ công để có control tốt hơn
    // Query parameters nếu cần
    query: {},
    // CORS và credentials
    withCredentials: true,
  });

  return socket;
}

/**
 * Socket event names (constants)
 * Định nghĩa các event names để tránh typo
 */
export const SocketEvents = {
  // Connection events
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  CONNECT_ERROR: 'connect_error',
  RECONNECT: 'reconnect',
  RECONNECT_ATTEMPT: 'reconnect_attempt',
  RECONNECT_ERROR: 'reconnect_error',
  RECONNECT_FAILED: 'reconnect_failed',
  // Domain events - trigger server revalidation
  UPDATE_STORE_REQUEST: 'update-store-request',
  TRANSACTION_CREATED: 'transaction.created',
  TRANSACTION_APPROVED: 'transaction.approved',
  TRANSACTION_REJECTED: 'transaction.rejected',
} as const;
