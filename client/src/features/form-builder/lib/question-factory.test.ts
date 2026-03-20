import { describe, expect, it } from 'vitest';
import { QuestionType } from '@/shared/api/graphql.generated';
import { createDraftQuestion } from './question-factory';

describe('createDraftQuestion', () => {
  it('creates multiple choice questions with default options', () => {
    const result = createDraftQuestion(QuestionType.MultipleChoice, 0);

    expect(result.type).toBe(QuestionType.MultipleChoice);
    expect(result.options).toEqual(['Option 1', 'Option 2']);
  });

  it('creates text questions without options', () => {
    const result = createDraftQuestion(QuestionType.Text, 1);

    expect(result.type).toBe(QuestionType.Text);
    expect(result.options).toEqual([]);
  });
});
