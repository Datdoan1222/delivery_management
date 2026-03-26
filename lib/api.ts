import { unauthorized } from 'next/navigation';
import qs from 'qs';

/**
 * Build URL with query parameters
 */
export function buildUrl(endpoint: string, params?: Record<string, unknown>): string {
  if (!params || Object.keys(params).length === 0) {
    return endpoint;
  }
  const queryString = qs.stringify(params, { arrayFormat: 'brackets' });
  return `${endpoint}?${queryString}`;
}

export class ApiClient {
  private baseUrl: string;

  constructor(baseUrl?: string) {
    this.baseUrl = (baseUrl || process.env.NEXT_PUBLIC_API_URL || '').replace(/\/$/, '');
  }

  /**
   * Get access token from cookies (server-side only)
   */
  private async getAccessToken(): Promise<string | null> {
    try {
      // Only works in server components/actions
      const { cookies } = await import('next/headers');
      const cookieStore = await cookies();
      return cookieStore.get('accessToken')?.value || null;
    } catch {
      // Not in server context
      return null;
    }
  }

  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    // Get access token from cookies (server-side only)
    const accessToken = await this.getAccessToken();

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      // Auto-add Authorization header if access token exists
      ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
      // Headers from RequestInit (will override above)
      ...(options?.headers as Record<string, string>),
    };

    // Remove Content-Type for FormData
    if (options?.body instanceof FormData) {
      delete headers['Content-Type'];
    }

    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        headers,
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        console.log(JSON.stringify(data, null, 2));
        if (response.status === 401) {
          throw new UnauthorizedError('Unauthorized');
        }
        console.log('Endpoint: ', `${this.baseUrl}${endpoint}`);
        throw new ApiError(data.message, data.errorCode);
      }

      return data as T;
    } catch (error) {
      if (error instanceof UnauthorizedError) {
        unauthorized();
      }
      if (error instanceof ApiError) throw error;
      throw new ApiError(error instanceof Error ? error.message : 'Network error', 'UNKNOWN_ERROR');
    }
  }

  async get<T>(endpoint: string, options?: RequestInit): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'GET' });
  }

  private resolveBody(data?: unknown): BodyInit | undefined {
    if (data instanceof FormData) {
      return data;
    }
    if (data === undefined) {
      return undefined;
    }
    return JSON.stringify(data);
  }

  async post<T>(endpoint: string, data?: unknown, options?: RequestInit): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'POST',
      body: this.resolveBody(data),
    });
  }

  async put<T>(endpoint: string, data?: unknown, options?: RequestInit): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'PUT',
      body: this.resolveBody(data),
    });
  }

  async delete<T>(endpoint: string, options?: RequestInit): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'DELETE' });
  }

  async patch<T>(endpoint: string, data?: unknown, options?: RequestInit): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'PATCH',
      body: this.resolveBody(data),
    });
  }
}
export class UnauthorizedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'UnauthorizedError';
  }
}

export class ApiError extends Error {
  errorCode?: string;

  constructor(message: string, errorCode?: string) {
    super(message);
    this.name = 'ApiError';
    this.errorCode = errorCode;
  }
}

const apiClient = new ApiClient();

export const api = {
  get: <T>(endpoint: string, options?: RequestInit) => apiClient.get<T>(endpoint, options),
  getWithParams: <T>(endpoint: string, params?: Record<string, unknown>, options?: RequestInit) =>
    apiClient.get<T>(buildUrl(endpoint, params), options),
  post: <T>(endpoint: string, data?: unknown, options?: RequestInit) =>
    apiClient.post<T>(endpoint, data, options),
  put: <T>(endpoint: string, data?: unknown, options?: RequestInit) =>
    apiClient.put<T>(endpoint, data, options),
  patch: <T>(endpoint: string, data?: unknown, options?: RequestInit) =>
    apiClient.patch<T>(endpoint, data, options),
  delete: <T>(endpoint: string, options?: RequestInit) => apiClient.delete<T>(endpoint, options),
};
