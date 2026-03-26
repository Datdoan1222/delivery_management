'use server';
import { ApiError, api } from '@/lib/api';
import { clearAuthCookies, setAuthCookies } from '@/lib/cookies';
import { LoginFormSchema } from '@/schemas/auth.schema';
import { LoginActionResponse, LoginResData } from '@/types/auth';
import { IManager } from '@/types/manager.type';
import { RoleEnum } from '@/lib/enums/role';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';

/**
 * Login function that calls the API endpoint
 */
export async function login(rawData: LoginFormSchema): Promise<LoginActionResponse> {
  let isLoginSuccess: boolean = false;
  try {
    const result = await api.post<LoginResData>('/api/managers/login', rawData);

    isLoginSuccess = true;
    // Set authentication cookies
    await setAuthCookies(result.accessToken, result.refreshToken);

    return {
      success: true,
      message: 'Đăng nhập thành công',
      callbackUrl: '/orders',
    };
  } catch (error) {
    if (error instanceof ApiError) {
      return {
        success: false,
        message: 'Tài khoản hoặc mật khẩu không chính xác',
        callbackUrl: '/login',
      };
    }
    return {
      success: false,
      message: 'Đăng nhập thất bại. Vui lòng thử lại sau.',
      callbackUrl: '/login',
    };
  } finally {
    if (isLoginSuccess) {
      redirect('/orders');
    }
  }
}

export async function logout() {
  await clearAuthCookies();
  redirect('/login');
}

export async function getProfile(): Promise<IManager> {
  return await api.get<IManager>('/api/managers/info');
}

export async function canAccessAllAreas(): Promise<boolean> {
  const profile = await getProfile();
  return profile.role === RoleEnum.ADMIN;
}


/**
 * Server action để lấy socket token an toàn
 * Lấy token từ httpOnly cookie (chỉ có thể truy cập từ server-side)
 *
 * @returns Token string hoặc null nếu không có token
 */
export async function getSocketToken(): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;
    return accessToken || null;
  } catch (error) {
    console.error("Failed to get socket token:", error);
    return null;
  }
}