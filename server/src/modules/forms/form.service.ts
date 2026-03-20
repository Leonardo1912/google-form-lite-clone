import { createId } from '../../utils/id.js';
import { db } from '../../store/db.js';
import {
  questionTypes,
  type Answer,
  type CreateFormInput,
  type CreateQuestionInput,
  type Form,
  type Question,
  type QuestionType,
  type ResponseEntity,
} from './form.types.js';

const choiceQuestionTypes = new Set<QuestionType>(['MULTIPLE_CHOICE', 'CHECKBOX']);

const ensureQuestionType = (value: string): QuestionType => {
  if (questionTypes.includes(value as QuestionType)) {
    return value as QuestionType;
  }

  throw new Error(`Unsupported question type: ${value}`);
};

const normalizeOptions = (type: QuestionType, options?: string[] | null): string[] => {
  if (!choiceQuestionTypes.has(type)) {
    return [];
  }

  const normalized = (options ?? [])
    .map((option) => option.trim())
    .filter(Boolean);

  if (normalized.length === 0) {
    throw new Error(`Question type ${type} requires at least one option.`);
  }

  return [...new Set(normalized)];
};

const normalizeQuestion = (question: CreateQuestionInput): Question => {
  const title = question.title.trim();

  if (!title) {
    throw new Error('Question title is required.');
  }

  const type = ensureQuestionType(question.type);

  return {
    id: createId(),
    title,
    type,
    options: normalizeOptions(type, question.options),
    required: question.required ?? false,
  };
};

const normalizeAnswer = (answer: Answer): Answer => ({
  questionId: answer.questionId,
  value: answer.value ?? null,
  values: answer.values ?? null,
});

const assertQuestionAnswerValidity = (question: Question, answer: Answer | undefined): void => {
  if (!answer) {
    if (question.required) {
      throw new Error(`Required question "${question.title}" is missing.`);
    }

    return;
  }

  switch (question.type) {
    case 'TEXT': {
      const value = answer.value?.trim() ?? '';
      if (question.required && !value) {
        throw new Error(`Question "${question.title}" requires a text answer.`);
      }
      return;
    }

    case 'DATE': {
      const value = answer.value?.trim() ?? '';
      if (!value) {
        if (question.required) {
          throw new Error(`Question "${question.title}" requires a date.`);
        }
        return;
      }

      const isValidDate = !Number.isNaN(new Date(value).getTime());
      if (!isValidDate) {
        throw new Error(`Question "${question.title}" contains an invalid date.`);
      }
      return;
    }

    case 'MULTIPLE_CHOICE': {
      const value = answer.value?.trim() ?? '';
      if (!value) {
        if (question.required) {
          throw new Error(`Question "${question.title}" requires one option.`);
        }
        return;
      }

      if (!question.options.includes(value)) {
        throw new Error(`Question "${question.title}" contains an invalid option.`);
      }
      return;
    }

    case 'CHECKBOX': {
      const values = (answer.values ?? []).filter(Boolean);
      if (question.required && values.length === 0) {
        throw new Error(`Question "${question.title}" requires at least one selection.`);
      }

      const hasInvalidOption = values.some((value) => !question.options.includes(value));
      if (hasInvalidOption) {
        throw new Error(`Question "${question.title}" contains invalid selections.`);
      }
      return;
    }

    default:
      return;
  }
};

export const formService = {
  getForms(): Form[] {
    return [...db.forms.values()].sort((left, right) =>
      right.createdAt.localeCompare(left.createdAt),
    );
  },

  getFormById(formId: string): Form | null {
    return db.forms.get(formId) ?? null;
  },

  getResponses(formId: string): ResponseEntity[] {
    return [...(db.responsesByFormId.get(formId) ?? [])].sort((left, right) =>
      right.submittedAt.localeCompare(left.submittedAt),
    );
  },

  createForm(input: CreateFormInput): Form {
    const title = input.title.trim();

    if (!title) {
      throw new Error('Form title is required.');
    }

    const normalizedQuestions = (input.questions ?? []).map(normalizeQuestion);

    const form: Form = {
      id: createId(),
      title,
      description: input.description?.trim() ?? '',
      questions: normalizedQuestions,
      createdAt: new Date().toISOString(),
    };

    db.forms.set(form.id, form);
    db.responsesByFormId.set(form.id, []);

    return form;
  },

  submitResponse(formId: string, answers: Answer[] = []): ResponseEntity {
    const form = db.forms.get(formId);

    if (!form) {
      throw new Error('Form not found.');
    }

    const answersByQuestionId = new Map<string, Answer>();

    for (const answer of answers.map(normalizeAnswer)) {
      if (!form.questions.some((question) => question.id === answer.questionId)) {
        throw new Error(`Unknown questionId "${answer.questionId}" in response.`);
      }

      answersByQuestionId.set(answer.questionId, answer);
    }

    for (const question of form.questions) {
      const answer = answersByQuestionId.get(question.id);
      assertQuestionAnswerValidity(question, answer);
    }

    const response: ResponseEntity = {
      id: createId(),
      formId,
      answers: form.questions
        .map((question) => answersByQuestionId.get(question.id))
        .filter((answer): answer is Answer => Boolean(answer)),
      submittedAt: new Date().toISOString(),
    };

    const currentResponses = db.responsesByFormId.get(formId) ?? [];
    db.responsesByFormId.set(formId, [...currentResponses, response]);

    return response;
  },

  reset(): void {
    db.forms.clear();
    db.responsesByFormId.clear();
  },
};
