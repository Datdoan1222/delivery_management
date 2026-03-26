import { getAreas } from '@/actions/area';
import { getProfile } from '@/actions/auth';
import { getNotificationsWithPagination } from '@/actions/notifications';
import { BackButton } from '@/components/app-shell/back-button';
import { Main } from '@/components/app-shell/main';
import { PageHeader } from '@/components/layout/page-header';
import CreateNotificationForm from '@/features/notifications/components/forms/create-notification-form';
import NotificationsPageView from '@/features/notifications/views/notifications-page-view';
import { notificationSearchParamsSchema } from '@/schemas/notification.schema';

export default async function Page(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const params = notificationSearchParamsSchema.parse(searchParams);

  const [areas, profile, notificationsWithPagination] = await Promise.all([
    getAreas(),
    getProfile(),
    getNotificationsWithPagination(params),
  ]);

  return (
    <Main>
      <div className="mb-4 flex flex-col flex-wrap justify-between gap-x-4 space-y-4">
        <PageHeader
          title="Quản lý thông báo"
          description="Xem, tạo và cập nhật các thông báo gửi tới người dùng"

        />
        <div className="flex w-full justify-between gap-2">
          <BackButton />
          <CreateNotificationForm areas={areas} profile={profile} />
        </div>
      </div>
      <NotificationsPageView
        notificationsWithPagination={notificationsWithPagination}
        areas={areas}
        profile={profile}
      />
    </Main>
  );
}
