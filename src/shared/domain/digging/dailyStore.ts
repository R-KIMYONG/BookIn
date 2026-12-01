import { DiggingBook, DiggingDaily, DiggingReader } from '@/shared/domain/digging/types';

export const STORAGE_KEY = 'digging_daily_v2';
export const GUEST_USED_KEY = 'digging_guest_used';
export const getTodayKST = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Seoul' });

export const markGuestUsedToday = () => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(GUEST_USED_KEY, getTodayKST());
  } catch {
    // 저장 실패해도 앱은 동작 (시크릿 모드 등) → 서버 429가 최종 방어
  }
};

export const isGuestUsedToday = (): boolean => {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem(GUEST_USED_KEY) === getTodayKST();
  } catch {
    return false;
  }
};

export const clearTodayDigging = () => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // 삭제 실패해도 앱은 동작 (시크릿 모드 등)
  }
};

export const loadTodayDigging = (): DiggingDaily | null => {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed.date !== getTodayKST()) return null;

    return parsed;
  } catch {
    return null;
  }
};

export const saveTodayDigging = (answers: string[], reader: DiggingReader, books: DiggingBook[]) => {
  if (typeof window === 'undefined') return;
  try {
    const value: DiggingDaily = { date: getTodayKST(), answers, reader, books };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // 저장 실패해도 앱은 동작 (시크릿 모드 등)
  }
};
