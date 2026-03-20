import { QuestionType, type QuestionInput } from '@/shared/api/graphql.generated';
import type { BuilderQuestion, CreateFormPayload } from '../model/builder.types';

const trimOptions = (question: BuilderQuestion): string[] => {
  if (
    question.type !== QuestionType.MultipleChoice &&
    question.type !== QuestionType.Checkbox
  ) {
    return [];
  }

  return question.options.map((option) => option.trim()).filter(Boolean);
};

export const toCreateFormPayload = (
  title: string,
  description: string,
  questions: BuilderQuestion[],
): CreateFormPayload => {
  const normalizedQuestions: QuestionInput[] = questions.map((question) => ({
    title: question.title.trim(),
    type: question.type,
    required: question.required,
    options: trimOptions(question),
  }));

  return {
    title: title.trim(),
    description: description.trim(),
    questions: normalizedQuestions,
  };
};

export const validateBuilderPayload = (payload: CreateFormPayload): string | null => {
  if (!payload.title) {
    return 'Form title is required.';
  }

  const invalidQuestion = payload.questions.find((question) => !question.title.trim());

  if (invalidQuestion) {
    return 'Each question must have a title.';
  }

  const invalidChoiceQuestion = payload.questions.find(
    (question) =>
      (question.type === QuestionType.MultipleChoice || question.type === QuestionType.Checkbox) &&
      (question.options?.length ?? 0) === 0,
  );

  if (invalidChoiceQuestion) {
    return 'Choice-based questions must have at least one option.';
  }

  return null;
};
