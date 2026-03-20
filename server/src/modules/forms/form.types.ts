export const questionTypes = [
  'TEXT',
  'MULTIPLE_CHOICE',
  'CHECKBOX',
  'DATE',
] as const;

export type QuestionType = (typeof questionTypes)[number];

export interface Question {
  id: string;
  title: string;
  type: QuestionType;
  options: string[];
  required: boolean;
}

export interface Form {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  createdAt: string;
}

export interface Answer {
  questionId: string;
  value?: string | null;
  values?: string[] | null;
}

export interface ResponseEntity {
  id: string;
  formId: string;
  answers: Answer[];
  submittedAt: string;
}

export interface CreateQuestionInput {
  title: string;
  type: QuestionType;
  options?: string[] | null;
  required?: boolean | null;
}

export interface CreateFormInput {
  title: string;
  description?: string | null;
  questions?: CreateQuestionInput[] | null;
}

export interface SubmitResponseInput {
  formId: string;
  answers?: Answer[] | null;
}
