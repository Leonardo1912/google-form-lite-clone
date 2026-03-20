import type { Form, Response } from '@/shared/api/graphql.generated';
import { EmptyState } from '@/shared/ui/empty';
import { Card } from '@/shared/ui/card';
import { formatDateTime } from '@/shared/lib/date';

const renderAnswerValue = (response: Response, questionId: string): string => {
  const answer = response.answers.find((item) => item.questionId === questionId);

  if (!answer) {
    return '—';
  }

  if (answer.values?.length) {
    return answer.values.join(', ');
  }

  return answer.value || '—';
};

export const ResponsesList = ({
  form,
  responses,
}: {
  form: Form;
  responses: Response[];
}) => {
  if (responses.length === 0) {
    return (
      <EmptyState
        title="No responses yet"
        description="Share the form first, then submissions will appear here."
      />
    );
  }

  return (
    <div className="space-y-4">
      {responses.map((response, index) => (
        <Card key={response.id}>
          <div className="mb-5 flex flex-col gap-1 border-b border-slate-100 pb-4">
            <h3 className="text-lg font-semibold text-slate-900">Submission #{index + 1}</h3>
            <p className="text-sm text-slate-500">{formatDateTime(response.submittedAt)}</p>
          </div>

          <div className="space-y-4">
            {form.questions.map((question) => (
              <div className="rounded-xl bg-slate-50 p-4" key={question.id}>
                <p className="text-sm font-semibold text-slate-900">{question.title}</p>
                <p className="mt-2 text-sm text-slate-600">
                  {renderAnswerValue(response, question.id)}
                </p>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
};
