import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/shared/constants/site';
import { HOME_SECTIONS } from '@/shared/lib/yes24/constants';

const sitemap = (): MetadataRoute.Sitemap => {
  // 책 상세는 넣지 않음: 봇이 책마다 방문하면 YES24 API 일일 한도를 소모함
  const fixed: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE_URL}/digging`, changeFrequency: 'weekly', priority: 0.7 },
    ...HOME_SECTIONS.map((s) => ({
      url: `${SITE_URL}/category/${s.categoryId}`,
      changeFrequency: 'daily' as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/architecture`, changeFrequency: 'monthly', priority: 0.5 },
  ];

  return fixed;
};

export default sitemap;
