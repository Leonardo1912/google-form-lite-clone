import { QuestionType } from '@/shared/api/graphql.generated';
import type { BuilderQuestion } from '../model/builder.types';

const baseOptions = ['Option 1', 'Option 2'];

export const createDraftQuestion = (
  type: QuestionType,
  index: number,
): BuilderQuestion => {
  const title = `Question ${index + 1}`;

  switch (type) {
    case QuestionType.MultipleChoice:
      return {
        clientId: crypto.randomUUID(),
        title,
        type,
        required: false,
        options: [...baseOptions],
      };

    case QuestionType.Checkbox:
      return {
        clientId: crypto.randomUUID(),
        title,
        type,
        required: false,
        options: [...baseOptions],
      };

    case QuestionType.Date:
      return {
        clientId: crypto.randomUUID(),
        title,
        type,
        required: false,
        options: [],
      };

    case QuestionType.Text:
    default:
      return {
        clientId: crypto.randomUUID(),
        title,
        type: QuestionType.Text,
        required: false,
        options: [],
      };
  }
};
