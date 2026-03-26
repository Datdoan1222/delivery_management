'use server';
import { IManager } from '@/types/manager.type';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function fetchProfile() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;
  if (!accessToken) {
    redirect('/login');
  }

  const response = await fetch(process.env.NEXT_PUBLIC_API_URL + '/api/managers/info', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
  });
  if (!response.ok) {
    throw new Error('Failed to fetch profile');
  }
  return (await response.json()) as IManager;
}
