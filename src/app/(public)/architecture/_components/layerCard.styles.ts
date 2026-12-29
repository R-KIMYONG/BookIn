import { LayerId } from '@/shared/domain/architecture/types';

export type CardVariant = 'default' | 'dark';
export type CardLayout = 'row' | 'col';

// 카드 공통
export const cardBase =
  'block w-full rounded-md px-5 py-2 text-left shadow-[3px_3px_5px_3px_rgba(166,166,166,0.25)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main/50';

// 층별 테두리
export const borderStyle: Record<LayerId, string> = {
  client: 'border border-[#62C8FF]',
  server: 'border border-[#AF5858]',
  db: 'border border-[#01542E]',
  ext: 'border border-dashed border-[#5C5C5C]',
};

// 선택(상세 패널) 표시
export const selectedRingStyle: Record<LayerId, string> = {
  client: 'ring-4 ring-[#62C8FF]/30',
  server: 'ring-4 ring-[#AF5858]/30',
  db: 'ring-4 ring-[#01542E]/30',
  ext: 'ring-4 ring-[#5C5C5C]/30',
};

// 재생 중 지금 흐름이 지나가는 카드
export const activeOutlineStyle: Record<LayerId, string> = {
  client: 'outline outline-2 outline-offset-2 outline-[#62C8FF]',
  server: 'outline outline-2 outline-offset-2 outline-[#AF5858]',
  db: 'outline outline-2 outline-offset-2 outline-[#01542E]',
  ext: 'outline outline-2 outline-offset-2 outline-[#5C5C5C]',
};

export const bgStyle: Record<CardVariant, string> = {
  default: 'bg-white',
  dark: 'bg-black',
};

export const titleStyle: Record<CardVariant, string> = {
  default: 'text-black',
  dark: 'text-white',
};

export const subTitleStyle: Record<CardVariant, string> = {
  default: 'text-black',
  dark: 'text-[#F0F0F0]',
};

export const layoutStyle: Record<CardLayout, string> = {
  row: 'flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-10',
  col: 'flex flex-col items-start gap-3',
};

// 칩
export const chipBase = 'rounded-full px-3 py-2 text-xs whitespace-nowrap transition-colors duration-200';

export const chipStyle: Record<CardVariant, string> = {
  default: 'bg-[#F0F0F0] text-[#6D6D6D]',
  dark: 'bg-[#5c5c5c] text-white',
};

export const activeChipStyle: Record<LayerId, string> = {
  client: 'bg-[#62C8FF] text-[#08324A] font-bold motion-safe:animate-step-pop',
  server: 'bg-[#AF5858] text-white font-bold motion-safe:animate-step-pop',
  db: 'bg-[#01542E] text-white font-bold motion-safe:animate-step-pop',
  ext: 'bg-[#5C5C5C] text-white font-bold motion-safe:animate-step-pop',
};
