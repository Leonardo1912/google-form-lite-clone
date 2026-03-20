import { Link } from 'react-router-dom';
import { FormsList } from '@/features/forms-list/components/forms-list';
import { useGetFormsQuery } from '@/shared/api/graphql.generated';
import { Button } from '@/shared/ui/button';
import { LoadingState } from '@/shared/ui/loading';
import { StatusMessage } from '@/shared/ui/status';

export const HomePage = () => {
  const { data, isLoading, isError } = useGetFormsQuery();

  if (isLoading) {
    return <LoadingState label="Loading forms..." />;
  }

  if (isError) {
    return <StatusMessage variant="error">Failed to load forms.</StatusMessage>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-3xl bg-slate-900 px-8 py-10 text-white md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-300">Forms workspace</p>
          <h1 className="mt-2 text-3xl font-semibold">Create, share, and review responses.</h1>
          <p className="mt-3 text-sm text-slate-300">
            A lightweight Google Forms clone built with React, RTK Query, GraphQL, and TypeScript.
          </p>
        </div>

        <Link to="/forms/new">
          <Button>Create new form</Button>
        </Link>
      </div>

      <FormsList forms={data?.forms ?? []} />
    </div>
  );
};
