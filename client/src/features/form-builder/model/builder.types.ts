import { QuestionType, type QuestionInput } from '@/shared/api/graphql.generated';

export interface BuilderQuestion {
  clientId: string;
  title: string;
  type: QuestionType;
  required: boolean;
  options: string[];
}

export interface BuilderState {
  title: string;
  description: string;
  questions: BuilderQuestion[];
}

export interface CreateFormPayload {
  title: string;
  description: string;
  questions: QuestionInput[];
}
