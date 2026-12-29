import { Layer, LayerId } from './types';

export const GITHUB_BLOB_URL = 'https://github.com/R-KIMYONG/BookIn/blob/master/';
export const PORTFOLIO_BASE_URL = 'https://hickory-lilac-52f.notion.site/BookIn-dd57ba36925e439d97f972a009a93327#';
export const layers: Record<LayerId, Layer> = {
  client: {
    id: 'client',
    title: '클라이언트',
    subTitle: 'React 19, 브라우저',
    chips: ['TanStack Query', 'Zustand', '낙관적 업데이트', 'pushState + prefetch'],
    refs: [
      { label: '트러블슈팅 1', href: '38895de72bd08062b2dcd20b9cac3873' },
      { label: '트러블슈팅 2', href: '42b95de72bd081ceb646ea2b04734b04' },
    ],
    codeLinks: [
      { label: '낙관적 업데이트', path: 'src/hooks/like/useLike.ts' },
      { label: '목록 URL 상태, 히스토리 복원', path: 'src/hooks/url/useUrlParams.ts' },
    ],
    desc: '서버 상태는 TanStack Query, UI 상태는 Zustand로 나눴어요. 좋아요, 북마크, 댓글 작성은 낙관적 업데이트로 바로 반영하고, 목록은 첫 진입만 SSR한 뒤 히스토리 복원과 인접 페이지 prefetch로 이동해요.',
  },
  server: {
    id: 'server',
    title: 'Next.js / Vercel',
    subTitle: '서울 리전 icn1 통일',
    chips: ['RSC + Suspense', 'Route Handler', '서버 캐시', 'server-only', 'Vercel Cron'],
    refs: [{ label: '의사결정 1', href: '38895de72bd080ae9fe5c3ea78fd39a0' }],
    codeLinks: [
      { label: '섹션별 Suspense 스트리밍', path: 'src/app/(public)/(detailMainPage)/[id]/page.tsx' },
      { label: '서울 리전 설정', path: 'vercel.json' },
    ],
    desc: '상세, 마이페이지는 섹션별 Suspense로 스트리밍해 느린 섹션이 첫 화면을 막지 않아요. 쓰기와 AI 호출은 Route Handler, 로그인과 회원가입은 Server Actions로 서버에서만 처리하고, 함수 리전을 DB와 같은 서울로 맞춰 왕복 지연을 줄였어요.',
  },
  db: {
    id: 'db',
    title: 'Supabase',
    subTitle: 'Postgres, Auth',
    chips: ['RLS', 'Trigger / View', 'RPC', 'Auth'],
    refs: [{ label: '의사결정 4', href: '3d295de72bd0809a9a73f63c6e1c2ec7' }],
    codeLinks: [
      { label: '디깅 사용량 원자적 RPC', path: 'supabase/migrations/20261126000000_digging_usage.sql' },
      { label: 'RLS, 트리거, 뷰', path: 'supabase/migrations/20261029000000_yes24_item_id_schema.sql' },
    ],
    desc: '반응은 본인 것만, 책 정보와 집계는 서버만 쓰게 RLS로 막고, 조회수 +1은 트리거, 랭킹 점수는 뷰, 디깅 하루 사용량은 원자적 RPC로 DB가 직접 보장해요.',
  },
  ext: {
    id: 'ext',
    title: '외부 API',
    subTitle: '서버에서만 호출',
    chips: ['YES24 API', 'Claude Haiku', 'Voyage AI'],
    refs: [
      { label: '의사결정 2', href: '38895de72bd08083bb28ef643eb85e75' },
      { label: '의사결정 3', href: '38895de72bd080bcaedddacc71d2eaee' },
    ],
    codeLinks: [
      { label: 'Haiku 판정 + 남용 방지', path: 'src/app/api/digging/route.ts' },
      { label: 'Voyage 임베딩', path: 'src/shared/lib/embedding/embedText.ts' },
    ],
    desc: '도서 데이터는 YES24, 디깅 취향 판정은 Claude Haiku, 책 소개 임베딩은 Voyage AI가 맡아요. 모두 서버에서만 호출하고, 책 소개 원문과 벡터는 저장하지 않아요.',
  },
};
