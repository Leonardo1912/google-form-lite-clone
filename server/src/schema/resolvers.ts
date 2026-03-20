import { formService } from '../modules/forms/form.service.js';
import type { Answer, CreateQuestionInput } from '../modules/forms/form.types.js';

interface CreateFormArgs {
  title: string;
  description?: string | null;
  questions?: CreateQuestionInput[] | null;
}

interface SubmitResponseArgs {
  formId: string;
  answers?: Answer[] | null;
}

export const resolvers = {
  Query: {
    forms: () => formService.getForms(),
    form: (_: unknown, args: { id: string }) => formService.getFormById(args.id),
    responses: (_: unknown, args: { formId: string }) => formService.getResponses(args.formId),
  },
  Mutation: {
    createForm: (_: unknown, args: CreateFormArgs) =>
      formService.createForm({
        title: args.title,
        description: args.description,
        questions: args.questions,
      }),
    submitResponse: (_: unknown, args: SubmitResponseArgs) =>
      formService.submitResponse(args.formId, args.answers ?? []),
  },
};
