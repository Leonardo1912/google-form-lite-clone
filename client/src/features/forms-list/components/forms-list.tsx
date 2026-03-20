import { Link } from 'react-router-dom';
import type { Form } from '@/shared/api/graphql.generated';
import { EmptyState } from '@/shared/ui/empty';
import { Card } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { formatDateTime } from '@/shared/lib/date';

export const FormsList = ({ forms }: { forms: Form[] }) => {
  if (forms.length === 0) {
    return (
      <EmptyState
        title="No forms yet"
        description="Create your first form to start collecting responses."
      />
    );
  }

  return (
    <div className="grid gap-4">
      {forms.map((form) => (
        <Card key={form.id}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-xl font-semibold text-slate-900">{form.title}</h3>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                  {form.questions.length} questions
                </span>
              </div>

              {form.description && <p className="text-sm text-slate-600">{form.description}</p>}

              <p className="text-xs text-slate-400">Created {formatDateTime(form.createdAt)}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link to={`/forms/${form.id}/fill`}>
                <Button variant="primary">View form</Button>
              </Link>
              <Link to={`/forms/${form.id}/responses`}>
                <Button variant="secondary">View responses</Button>
              </Link>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};
