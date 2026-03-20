import { BuilderQuestionCard } from '@/features/form-builder/components/builder-question-card';
import { BuilderToolbar } from '@/features/form-builder/components/builder-toolbar';
import { useFormBuilder } from '@/features/form-builder/hooks/useFormBuilder';
import { Card } from '@/shared/ui/card';
import { Input } from '@/shared/ui/input';
import { Textarea } from '@/shared/ui/textarea';
import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty';
import { StatusMessage } from '@/shared/ui/status';

export const FormBuilderPage = () => {
  const {
    builder,
    validationError,
    isSaving,
    saveError,
    setTitle,
    setDescription,
    addQuestion,
    updateQuestionField,
    removeQuestion,
    addQuestionOption,
    updateQuestionOption,
    removeQuestionOption,
    submit,
  } = useFormBuilder();

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.5fr]">
      <div className="space-y-6">
        <Card className="space-y-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-brand-700">
              Builder
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">Create a new form</h1>
            <p className="mt-2 text-sm text-slate-600">
              Keep the components lean and push business logic into slices, hooks, and mappers.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Form title</label>
            <Input onChange={(event) => setTitle(event.target.value)} placeholder="Form title" value={builder.title} />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Description</label>
            <Textarea
              onChange={(event) => setDescription(event.target.value)}
              placeholder="What is this form about?"
              value={builder.description}
            />
          </div>
        </Card>

        <BuilderToolbar onAddQuestion={addQuestion} />

        {builder.questions.length === 0 ? (
          <EmptyState
            description="Add your first question from the toolbar to start building the form."
            title="No questions yet"
          />
        ) : (
          <div className="space-y-4">
            {builder.questions.map((question) => (
              <BuilderQuestionCard
                key={question.clientId}
                onFieldChange={updateQuestionField}
                onOptionAdd={addQuestionOption}
                onOptionChange={updateQuestionOption}
                onOptionRemove={removeQuestionOption}
                onRemove={removeQuestion}
                question={question}
              />
            ))}
          </div>
        )}

        {validationError && <StatusMessage variant="error">{validationError}</StatusMessage>}
        {saveError && <StatusMessage variant="error">{saveError}</StatusMessage>}
      </div>

      <div className="space-y-6">
        <Card className="sticky top-8">
          <h2 className="text-xl font-semibold text-slate-900">Summary</h2>
          <div className="mt-5 space-y-4 text-sm text-slate-600">
            <div className="flex items-center justify-between">
              <span>Questions</span>
              <span className="font-semibold text-slate-900">{builder.questions.length}</span>
            </div>

            <div className="flex items-center justify-between">
              <span>Required questions</span>
              <span className="font-semibold text-slate-900">
                {builder.questions.filter((question) => question.required).length}
              </span>
            </div>
          </div>

          <Button className="mt-6" fullWidth onClick={submit} type="button">
            {isSaving ? 'Saving...' : 'Save form'}
          </Button>
        </Card>
      </div>
    </div>
  );
};
