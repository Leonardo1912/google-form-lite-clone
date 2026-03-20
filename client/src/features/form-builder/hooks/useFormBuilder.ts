import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreateFormMutation, QuestionType } from '@/shared/api/graphql.generated';
import { useAppDispatch, useAppSelector } from '@/shared/hooks/redux';
import {
  addQuestion,
  addQuestionOption,
  removeQuestion,
  removeQuestionOption,
  resetBuilder,
  setBuilderMeta,
  updateQuestionField,
  updateQuestionOption,
} from '../model/builder.slice';
import { selectBuilderState } from '../model/builder.selectors';
import { toCreateFormPayload, validateBuilderPayload } from '../lib/builder-mappers';

export const useFormBuilder = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const builder = useAppSelector(selectBuilderState);
  const [createForm, createFormState] = useCreateFormMutation();
  const [validationError, setValidationError] = useState<string | null>(null);

  const payload = useMemo(
    () => toCreateFormPayload(builder.title, builder.description, builder.questions),
    [builder.description, builder.questions, builder.title],
  );

  const availableQuestionTypes = useMemo(
    () => [
      { label: 'Text input', value: QuestionType.Text },
      { label: 'Multiple choice', value: QuestionType.MultipleChoice },
      { label: 'Checkboxes', value: QuestionType.Checkbox },
      { label: 'Date', value: QuestionType.Date },
    ],
    [],
  );

  const submit = async () => {
    const error = validateBuilderPayload(payload);

    if (error) {
      setValidationError(error);
      return;
    }

    setValidationError(null);

    const result = await createForm(payload).unwrap();
    dispatch(resetBuilder());
    navigate(`/forms/${result.createForm.id}/fill`);
  };

  return {
    builder,
    availableQuestionTypes,
    validationError,
    isSaving: createFormState.isLoading,
    saveError: createFormState.error ? 'Failed to save the form.' : null,
    setTitle: (title: string) => dispatch(setBuilderMeta({ title })),
    setDescription: (description: string) => dispatch(setBuilderMeta({ description })),
    addQuestion: (type: QuestionType) => dispatch(addQuestion(type)),
    updateQuestionField: (
      clientId: string,
      field: 'title' | 'required' | 'type',
      value: string | boolean | QuestionType,
    ) => dispatch(updateQuestionField({ clientId, field, value })),
    removeQuestion: (clientId: string) => dispatch(removeQuestion(clientId)),
    addQuestionOption: (clientId: string) => dispatch(addQuestionOption(clientId)),
    updateQuestionOption: (clientId: string, optionIndex: number, value: string) =>
      dispatch(updateQuestionOption({ clientId, optionIndex, value })),
    removeQuestionOption: (clientId: string, optionIndex: number) =>
      dispatch(removeQuestionOption({ clientId, optionIndex })),
    submit,
  };
};
