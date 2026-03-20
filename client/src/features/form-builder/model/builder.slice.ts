import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { QuestionType } from '@/shared/api/graphql.generated';
import { createDraftQuestion } from '../lib/question-factory';
import type { BuilderQuestion, BuilderState } from './builder.types';

const initialState: BuilderState = {
  title: '',
  description: '',
  questions: [],
};

interface UpdateQuestionFieldPayload {
  clientId: string;
  field: 'title' | 'required' | 'type';
  value: string | boolean | QuestionType;
}

interface UpdateQuestionOptionPayload {
  clientId: string;
  optionIndex: number;
  value: string;
}

const isChoiceType = (type: QuestionType) =>
  type === QuestionType.MultipleChoice || type === QuestionType.Checkbox;

const normalizeQuestionForType = (question: BuilderQuestion): BuilderQuestion => {
  if (isChoiceType(question.type)) {
    return {
      ...question,
      options: question.options.length > 0 ? question.options : ['Option 1', 'Option 2'],
    };
  }

  return {
    ...question,
    options: [],
  };
};

const builderSlice = createSlice({
  name: 'builder',
  initialState,
  reducers: {
    setBuilderMeta(state, action: PayloadAction<{ title?: string; description?: string }>) {
      if (typeof action.payload.title === 'string') {
        state.title = action.payload.title;
      }

      if (typeof action.payload.description === 'string') {
        state.description = action.payload.description;
      }
    },
    addQuestion(state, action: PayloadAction<QuestionType>) {
      state.questions.push(createDraftQuestion(action.payload, state.questions.length));
    },
    updateQuestionField(state, action: PayloadAction<UpdateQuestionFieldPayload>) {
      const question = state.questions.find((item) => item.clientId === action.payload.clientId);

      if (!question) {
        return;
      }

      if (action.payload.field === 'type') {
        question.type = action.payload.value as QuestionType;
        Object.assign(question, normalizeQuestionForType(question));
        return;
      }

      if (action.payload.field === 'title') {
        question.title = String(action.payload.value);
        return;
      }

      if (action.payload.field === 'required') {
        question.required = Boolean(action.payload.value);
      }
    },
    removeQuestion(state, action: PayloadAction<string>) {
      state.questions = state.questions.filter((item) => item.clientId !== action.payload);
    },
    addQuestionOption(state, action: PayloadAction<string>) {
      const question = state.questions.find((item) => item.clientId === action.payload);

      if (!question || !isChoiceType(question.type)) {
        return;
      }

      question.options.push(`Option ${question.options.length + 1}`);
    },
    updateQuestionOption(state, action: PayloadAction<UpdateQuestionOptionPayload>) {
      const question = state.questions.find((item) => item.clientId === action.payload.clientId);

      if (!question || !isChoiceType(question.type)) {
        return;
      }

      question.options[action.payload.optionIndex] = action.payload.value;
    },
    removeQuestionOption(
      state,
      action: PayloadAction<{ clientId: string; optionIndex: number }>,
    ) {
      const question = state.questions.find((item) => item.clientId === action.payload.clientId);

      if (!question || !isChoiceType(question.type)) {
        return;
      }

      question.options = question.options.filter((_, index) => index !== action.payload.optionIndex);
    },
    resetBuilder: () => initialState,
  },
});

export const {
  addQuestion,
  addQuestionOption,
  removeQuestion,
  removeQuestionOption,
  resetBuilder,
  setBuilderMeta,
  updateQuestionField,
  updateQuestionOption,
} = builderSlice.actions;

export const builderReducer = builderSlice.reducer;
