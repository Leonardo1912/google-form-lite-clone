import { useParams } from 'react-router-dom';
import { FormQuestionField } from '@/features/form-fill/components/form-question-field';
import { useFormSubmission } from '@/features/form-fill/hooks/useFormSubmission';
import { useGetFormQuery } from '@/shared/api/graphql.generated';
import { Card } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { LoadingState } from '@/shared/ui/loading';
import { StatusMessage } from '@/shared/ui/status';

export const FormFillPage = () => {
  const { id = '' } = useParams();
  const { data, isLoading, isError } = useGetFormQuery({ id });
  const form = data?.form;
  const {
    answers,
    answerCount,
    successMessage,
    validationError,
    isSubmitting,
    submissionError,
    updateTextAnswer,
    toggleCheckboxAnswer,
    submit,
  } = useFormSubmission(form);

  if (isLoading) {
    return <LoadingState label="Loading form..." />;
  }

  if (isError || !form) {
    return <StatusMessage variant="error">Form was not found.</StatusMessage>;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Card>
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-brand-700">Fill form</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">{form.title}</h1>
        {form.description && <p className="mt-3 text-sm text-slate-600">{form.description}</p>}
      </Card>

      <div className="space-y-4">
        {form.questions.map((question, index) => (
          <Card key={question.id}>
            <div className="mb-4">
              <p className="text-sm text-slate-500">Question {index + 1}</p>
              <h2 className="mt-1 text-lg font-semibold text-slate-900">
                {question.title}
                {question.required && <span className="ml-1 text-rose-600">*</span>}
              </h2>
            </div>

            <FormQuestionField
              onChangeText={updateTextAnswer}
              onToggleCheckbox={toggleCheckboxAnswer}
              question={question}
              value={answers[question.id]}
            />
          </Card>
        ))}
      </div>

      {validationError && <StatusMessage variant="error">{validationError}</StatusMessage>}
      {submissionError && <StatusMessage variant="error">{submissionError}</StatusMessage>}
      {successMessage && <StatusMessage variant="success">{successMessage}</StatusMessage>}

      <Card className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">Ready to submit?</h3>
          <p className="text-sm text-slate-500">{answerCount} question(s) currently answered.</p>
        </div>

        <Button onClick={submit} type="button">
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </Button>
      </Card>
    </div>
  );
};
