import { QUESTION_BANK } from './questionBank';

export const VALID_SIGNALS = new Set(
  QUESTION_BANK.flatMap((question) => {
    return question.options.map((option) => option.signal);
  })
);
