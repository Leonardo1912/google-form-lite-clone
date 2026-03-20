import { api } from '@/shared/api/baseApi';

export type Maybe<T> = T | null;
export type InputMaybe<T> = T | null | undefined;
export type Scalars = {
  ID: string;
  String: string;
  Boolean: boolean;
};

export enum QuestionType {
  Checkbox = 'CHECKBOX',
  Date = 'DATE',
  MultipleChoice = 'MULTIPLE_CHOICE',
  Text = 'TEXT',
}

export interface Question {
  id: Scalars['ID'];
  title: Scalars['String'];
  type: QuestionType;
  options: Scalars['String'][];
  required: Scalars['Boolean'];
}

export interface Form {
  id: Scalars['ID'];
  title: Scalars['String'];
  description: Scalars['String'];
  createdAt: Scalars['String'];
  questions: Question[];
}

export interface Answer {
  questionId: Scalars['ID'];
  value?: Maybe<Scalars['String']>;
  values?: Maybe<Scalars['String'][]>;
}

export interface Response {
  id: Scalars['ID'];
  formId: Scalars['ID'];
  submittedAt: Scalars['String'];
  answers: Answer[];
}

export interface QuestionInput {
  title: Scalars['String'];
  type: QuestionType;
  options?: InputMaybe<Scalars['String'][]>;
  required?: InputMaybe<Scalars['Boolean']>;
}

export interface AnswerInput {
  questionId: Scalars['ID'];
  value?: InputMaybe<Scalars['String']>;
  values?: InputMaybe<Scalars['String'][]>;
}

export interface GetFormsQuery {
  forms: Form[];
}

export interface GetFormQuery {
  form: Maybe<Form>;
}

export interface GetFormQueryVariables {
  id: Scalars['ID'];
}

export interface GetResponsesQuery {
  responses: Response[];
}

export interface GetResponsesQueryVariables {
  formId: Scalars['ID'];
}

export interface CreateFormMutation {
  createForm: Form;
}

export interface CreateFormMutationVariables {
  title: Scalars['String'];
  description?: InputMaybe<Scalars['String']>;
  questions?: InputMaybe<QuestionInput[]>;
}

export interface SubmitResponseMutation {
  submitResponse: Response;
}

export interface SubmitResponseMutationVariables {
  formId: Scalars['ID'];
  answers?: InputMaybe<AnswerInput[]>;
}

const GetFormsDocument = `
  query GetForms {
    forms {
      id
      title
      description
      createdAt
      questions {
        id
        title
        type
        options
        required
      }
    }
  }
`;

const GetFormDocument = `
  query GetForm($id: ID!) {
    form(id: $id) {
      id
      title
      description
      createdAt
      questions {
        id
        title
        type
        options
        required
      }
    }
  }
`;

const GetResponsesDocument = `
  query GetResponses($formId: ID!) {
    responses(formId: $formId) {
      id
      formId
      submittedAt
      answers {
        questionId
        value
        values
      }
    }
  }
`;

const CreateFormDocument = `
  mutation CreateForm($title: String!, $description: String, $questions: [QuestionInput!]) {
    createForm(title: $title, description: $description, questions: $questions) {
      id
      title
      description
      createdAt
      questions {
        id
        title
        type
        options
        required
      }
    }
  }
`;

const SubmitResponseDocument = `
  mutation SubmitResponse($formId: ID!, $answers: [AnswerInput!]) {
    submitResponse(formId: $formId, answers: $answers) {
      id
      formId
      submittedAt
      answers {
        questionId
        value
        values
      }
    }
  }
`;

export const generatedApi = api.injectEndpoints({
  endpoints: (build) => ({
    getForms: build.query<GetFormsQuery, void>({
      query: () => ({
        document: GetFormsDocument,
      }),
      providesTags: ['Forms'],
    }),
    getForm: build.query<GetFormQuery, GetFormQueryVariables>({
      query: (variables) => ({
        document: GetFormDocument,
        variables,
      }),
      providesTags: (_result, _error, variables) => [{ type: 'Form', id: variables.id }],
    }),
    getResponses: build.query<GetResponsesQuery, GetResponsesQueryVariables>({
      query: (variables) => ({
        document: GetResponsesDocument,
        variables,
      }),
      providesTags: (_result, _error, variables) => [{ type: 'Responses', id: variables.formId }],
    }),
    createForm: build.mutation<CreateFormMutation, CreateFormMutationVariables>({
      query: (variables) => ({
        document: CreateFormDocument,
        variables,
      }),
      invalidatesTags: ['Forms'],
    }),
    submitResponse: build.mutation<SubmitResponseMutation, SubmitResponseMutationVariables>({
      query: (variables) => ({
        document: SubmitResponseDocument,
        variables,
      }),
      invalidatesTags: (_result, _error, variables) => [
        { type: 'Responses', id: variables.formId },
      ],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetFormsQuery,
  useGetFormQuery,
  useGetResponsesQuery,
  useCreateFormMutation,
  useSubmitResponseMutation,
} = generatedApi;
