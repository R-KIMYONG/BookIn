import type { Metadata } from 'next';

export const SITE_URL = 'https://book-in-two.vercel.app';

export const baseOpenGraph: Metadata['openGraph'] = {
  title: 'BookIn',
  description: '책 추천 및 기록 서비스',
  url: SITE_URL,
  siteName: 'BookIn',
  images: [
    {
      url: `${SITE_URL}/images/og.png`,
      width: 1200,
      height: 630,
    },
  ],
  locale: 'ko_KR',
  type: 'website',
};
