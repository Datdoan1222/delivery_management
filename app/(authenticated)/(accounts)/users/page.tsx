import { getAreas } from '@/actions/area';
import { getProfile } from '@/actions/auth';
import { getUsersWithPagination } from '@/actions/users';
import UsersPageView from '@/features/users/components/views/users-page-view';
import { userSearchParamsSchema } from '@/schemas/user.schema';

interface UsersPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function UserPage({ searchParams }: UsersPageProps) {
  const resolvedSearchParams = await searchParams;
  const userSearchParams = userSearchParamsSchema.parse(resolvedSearchParams);

  const [usersWithPagination, profile, areas] = await Promise.all([
    getUsersWithPagination(userSearchParams),
    getProfile(),
    getAreas(),
  ]);
  return (
    <UsersPageView usersWithPagination={usersWithPagination} profile={profile} areas={areas} />
  );
}
