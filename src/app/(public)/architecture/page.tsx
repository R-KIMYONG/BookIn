import type { Metadata } from 'next';
import ArchitectureView from './_components/ArchitectureView';
import { baseOpenGraph } from '@/shared/constants/site';

export const metadata: Metadata = {
  title: '아키텍처',
  description:
    'BookIn의 클라이언트, 서버, DB, 외부 API 구조와 추천, 남용 방지, 좋아요, 스트리밍 데이터 흐름을 인터랙티브하게 보여줘요.',
  alternates: { canonical: '/architecture' },
  openGraph: {
    ...baseOpenGraph,
    url: '/architecture',
    title: '아키텍처 | BookIn',
    description:
      'BookIn의 클라이언트, 서버, DB, 외부 API 구조와 추천, 남용 방지, 좋아요, 스트리밍 데이터 흐름을 인터랙티브하게 보여줘요.',
  },
};

const ArchitecturePage = () => {
  return <ArchitectureView />;
};

export default ArchitecturePage;
