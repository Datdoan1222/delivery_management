import { getAreas } from '@/actions/area';
import { getProfile } from '@/actions/auth';
import { getBannersWithPagination } from '@/actions/banners';
import { BackButton } from '@/components/app-shell/back-button';
import BannersPageView from '@/features/banners/views/banners-page-view';
import CreateBannerForm from '@/features/banners/forms/create-banner-form';
import { PageHeader } from '@/components/layout/page-header';
import { Main } from '@/components/app-shell/main';
import { bannerSearchParamsSchema } from '@/schemas/banner.schema';

export default async function Page(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const params = bannerSearchParamsSchema.parse(searchParams);

  const [areas, profile, bannersWithPagination] = await Promise.all([
    getAreas(),
    getProfile(),
    getBannersWithPagination(params),
  ]);

  return (
    <Main>
      <div className="mb-4 flex flex-col flex-wrap justify-between gap-x-4 space-y-4">
        <PageHeader title="Quản lý Banner" description="Xem, tạo, cập nhật và quản lý banner" />
        <div className="flex w-full justify-between gap-2">
          <BackButton />
          <CreateBannerForm areas={areas} profile={profile} />
        </div>
      </div>
      <BannersPageView bannersWithPagination={bannersWithPagination} />
    </Main>
  );
}
