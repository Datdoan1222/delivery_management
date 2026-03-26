import NotificationTable from '@/features/notifications/components/notification-table';
import { type IArea } from '@/types/area';
import { type IProfile } from '@/types/auth';
import { type Notification } from '@/types/notification.type';
import { type IPaginationRes } from '@/types/global.type';

interface NotificationsPageViewProps {
  notificationsWithPagination: IPaginationRes<Notification>;
  areas: IArea[];
  profile: IProfile;
}

export default function NotificationsPageView({
  notificationsWithPagination,
  areas,
  profile,
}: NotificationsPageViewProps) {
  return (
    <NotificationTable
      data={notificationsWithPagination.data}
      pagination={notificationsWithPagination.pagination}
      areas={areas}
      profile={profile}
    />
  );
}

