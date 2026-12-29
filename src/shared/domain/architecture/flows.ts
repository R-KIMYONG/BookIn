import { Flow, FlowId } from './types';

export const flows: Record<FlowId, Flow> = {
  recommend: {
    id: 'recommend',
    title: '추천',
    summary: '도서 데이터를 미리 쌓지 않고, 요청할 때 후보를 가져와 랭킹한 뒤 결과만 저장해요',
    steps: [
      { layer: 'client', desc: '좋아요, 북마크, 댓글 반응 수집', chip: '낙관적 업데이트' },
      { layer: 'db', desc: '반응한 책과 비슷한 분류 찾기', chip: 'RPC' },
      { layer: 'ext', desc: 'YES24로 후보 조회', chip: 'YES24 API' },
      { layer: 'ext', desc: '책 소개 임베딩', chip: 'Voyage AI' },
      { layer: 'server', desc: '메모리에서 코사인 랭킹', chip: 'Route Handler' },
      { layer: 'db', desc: '추천 결과만 저장 (소개, 벡터 X)', chip: 'RLS' },
      { layer: 'client', desc: '추천 레일 렌더', chip: 'TanStack Query' },
    ],
  },
  guard: {
    id: 'guard',
    title: '남용 방지',
    summary: '자유 입력 없이, 하루 사용량을 DB에서 원자적으로 세요',
    steps: [
      { layer: 'client', desc: '선택형 문답만 입력', chip: null },
      { layer: 'server', desc: '화이트리스트 검사, 어긋나면 400', chip: 'Route Handler' },
      { layer: 'db', desc: '하루 사용량 원자적 +1', chip: 'RPC' },
      { layer: 'server', desc: '초과면 429, 통과면 계속', chip: 'Route Handler' },
      { layer: 'ext', desc: 'Haiku 판정 → 추천', chip: 'Claude Haiku' },
      { layer: 'client', desc: '429는 가입 안내로 표시', chip: null },
    ],
  },
  like: {
    id: 'like',
    title: '좋아요',
    summary: '응답을 기다리지 않고 먼저 반영하고, 실패하면 되돌려요',
    steps: [
      { layer: 'client', desc: '클릭 즉시 화면 반영', chip: '낙관적 업데이트' },
      { layer: 'server', desc: 'API 요청', chip: 'Route Handler' },
      { layer: 'db', desc: '저장, 트리거로 좋아요 수 +1', chip: 'Trigger / View' },
      { layer: 'client', desc: '실패하면 이전 값으로 되돌림', chip: '낙관적 업데이트' },
      { layer: 'client', desc: '추천 레일, 반응 수 캐시 무효화', chip: 'TanStack Query' },
    ],
  },
  stream: {
    id: 'stream',
    title: '스트리밍',
    summary: '느린 섹션이 첫 화면을 막지 않도록 섹션별로 따로 보내요',
    steps: [
      { layer: 'client', desc: '상세 페이지 요청', chip: null },
      { layer: 'ext', desc: 'YES24 상세 조회', chip: 'YES24 API' },
      { layer: 'db', desc: '책 정보 저장, 실패해도 계속', chip: null },
      { layer: 'server', desc: '책 정보, 댓글, 추천 레일 따로 스트리밍', chip: 'RSC + Suspense' },
      { layer: 'client', desc: '뼈대 먼저, 준비된 섹션부터 표시', chip: null },
    ],
  },
};
