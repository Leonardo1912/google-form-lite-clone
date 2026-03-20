import { useMemo, useState } from 'react';
import { useSubmitResponseMutation, type Form } from '@/shared/api/graphql.generated';
import { buildAnswerInputs, type AnswersState, validateAnswers } from '../model/form-fill.types';

export const useFormSubmission = (form: Form | null | undefined) => {
  const [answers, setAnswers] = useState<AnswersState>({});
  const [submitResponse, submitState] = useSubmitResponseMutation();
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  const answerCount = useMemo(() => Object.keys(answers).length, [answers]);

  const updateTextAnswer = (questionId: string, value: string) => {
    setAnswers((current) => ({
      ...current,
      [questionId]: value,
    }));
  };

  const toggleCheckboxAnswer = (questionId: string, value: string) => {
    setAnswers((current) => {
      const currentValues = Array.isArray(current[questionId]) ? (current[questionId] as string[]) : [];
      const nextValues = currentValues.includes(value)
        ? currentValues.filter((item) => item !== value)
        : [...currentValues, value];

      return {
        ...current,
        [questionId]: nextValues,
      };
    });
  };

  const submit = async () => {
    if (!form) {
      return;
    }

    const validation = validateAnswers(form, answers);

    if (!validation.isValid) {
      setValidationError(validation.message);
      setSuccessMessage(null);
      return;
    }

    setValidationError(null);

    const preparedAnswers = buildAnswerInputs(form, answers);

    await submitResponse({
      formId: form.id,
      answers: preparedAnswers,
    }).unwrap();

    setSuccessMessage('Form submitted successfully.');
    setAnswers({});
  };

  return {
    answers,
    answerCount,
    successMessage,
    validationError,
    isSubmitting: submitState.isLoading,
    submissionError: submitState.error ? 'Failed to submit form.' : null,
    updateTextAnswer,
    toggleCheckboxAnswer,
    submit,
  };
};
