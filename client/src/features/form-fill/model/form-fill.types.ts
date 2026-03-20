import { QuestionType, type AnswerInput, type Form } from '@/shared/api/graphql.generated';

export type AnswerValue = string | string[];

export type AnswersState = Record<string, AnswerValue>;

export interface ValidationResult {
  isValid: boolean;
  message: string | null;
}

export const isChoiceType = (type: QuestionType) =>
  type === QuestionType.MultipleChoice || type === QuestionType.Checkbox;

export const isCheckboxType = (type: QuestionType) => type === QuestionType.Checkbox;

export const buildAnswerInputs = (form: Form, answers: AnswersState): AnswerInput[] =>
  form.questions.reduce<AnswerInput[]>((accumulator, question) => {
    const currentValue = answers[question.id];

    if (question.type === QuestionType.Checkbox) {
      const values = Array.isArray(currentValue) ? currentValue : [];

      if (values.length > 0) {
        accumulator.push({
          questionId: question.id,
          values,
        });
      }

      return accumulator;
    }

    const value = Array.isArray(currentValue) ? '' : currentValue ?? '';

    if (value) {
      accumulator.push({
        questionId: question.id,
        value,
      });
    }

    return accumulator;
  }, []);

export const validateAnswers = (form: Form, answers: AnswersState): ValidationResult => {
  const missingRequiredQuestion = form.questions.find((question) => {
    const currentValue = answers[question.id];

    if (!question.required) {
      return false;
    }

    if (question.type === QuestionType.Checkbox) {
      return !Array.isArray(currentValue) || currentValue.length === 0;
    }

    return typeof currentValue !== 'string' || currentValue.trim().length === 0;
  });

  if (missingRequiredQuestion) {
    return {
      isValid: false,
      message: `Please answer the required question "${missingRequiredQuestion.title}".`,
    };
  }

  return {
    isValid: true,
    message: null,
  };
};
