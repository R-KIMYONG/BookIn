import { DiggingResultType } from '@/shared/domain/digging/types';

export class DiggingRequestError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'DiggingRequestError';
    this.status = status;
  }
}

export const getDiggingResultBookList = async (answers: string[]) => {
  const res = await fetch('/api/digging', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(answers),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new DiggingRequestError(
      body?.message ?? '책을 찾는 중 문제가 생겼어요. 잠시 후 다시 시도해 주세요.',
      res.status
    );
  }

  const diggingData: DiggingResultType = await res.json();
  return diggingData;
};
