import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/shared/constants/site';

const PRIVATE_PATHS = [
  '/api/',
  '/mypage',
  '/login',
  '/signup',
  '/forgot-password',
  '/reset-password',
  '/auth-code-error',
  '/email-confirmed',
];
const ALLOWED_BOTS = [
  'Googlebot',
  'Yeti',
  'facebookexternalhit',
  'kakaotalk-scrap',
  'Slackbot',
  'LinkedInBot',
  'Twitterbot',
  'Discordbot',
];
const robots = (): MetadataRoute.Robots => {
  return {
    rules: [
      { userAgent: ALLOWED_BOTS, allow: '/', disallow: PRIVATE_PATHS },
      { userAgent: 'Applebot', disallow: '/' },
      { userAgent: '*', disallow: '/' },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
};
export default robots;
