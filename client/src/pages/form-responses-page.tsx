import { useParams } from 'react-router-dom';
import { ResponsesList } from '@/features/form-responses/components/responses-list';
import { useGetFormQuery, useGetResponsesQuery } from '@/shared/api/graphql.generated';
import { Card } from '@/shared/ui/card';
import { LoadingState } from '@/shared/ui/loading';
import { StatusMessage } from '@/shared/ui/status';

export const FormResponsesPage = () => {
  const { id = '' } = useParams();
  const formQuery = useGetFormQuery({ id });
  const responsesQuery = useGetResponsesQuery({ formId: id });

  if (formQuery.isLoading || responsesQuery.isLoading) {
    return <LoadingState label="Loading responses..." />;
  }

  if (formQuery.isError || responsesQuery.isError || !formQuery.data?.form) {
    return <StatusMessage variant="error">Failed to load responses.</StatusMessage>;
  }

  const form = formQuery.data.form;
  const responses = responsesQuery.data?.responses ?? [];

  return (
    <div className="space-y-6">
      <Card>
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-brand-700">Responses</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">{form.title}</h1>
        <p className="mt-3 text-sm text-slate-600">
          {responses.length} submission(s) collected so far.
        </p>
      </Card>

      <ResponsesList form={form} responses={responses} />
    </div>
  );
};
