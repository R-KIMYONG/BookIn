export const QUESTIONS_COUNT = 5;

export const DIGGING_GUIDE = [
  { term: '왜?', desc: '뭘 읽을지 막막할 때, 검색어 없이도 지금 나에게 맞는 책을 만날 수 있어요.' },
  { term: '어떻게?', desc: '5개의 질문에 끌리는 대로 답해 주세요. 정답은 없어요.' },
  { term: '그러면?', desc: 'AI가 나의 독자 유형을 읽어 주고, 어울리는 책을 골라 드려요.' },
] as const;

export const DIGGING_DAILY_LIMIT = {
  guest: 1,
  member: 5,
} as const;
