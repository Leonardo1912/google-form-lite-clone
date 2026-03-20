import { Button } from '@/shared/ui/button';
import { Card } from '@/shared/ui/card';
import { Input } from '@/shared/ui/input';
import { Select } from '@/shared/ui/select';
import { QuestionType } from '@/shared/api/graphql.generated';
import type { BuilderQuestion } from '../model/builder.types';

interface BuilderQuestionCardProps {
  question: BuilderQuestion;
  onRemove: (clientId: string) => void;
  onFieldChange: (
    clientId: string,
    field: 'title' | 'required' | 'type',
    value: string | boolean | QuestionType,
  ) => void;
  onOptionAdd: (clientId: string) => void;
  onOptionChange: (clientId: string, optionIndex: number, value: string) => void;
  onOptionRemove: (clientId: string, optionIndex: number) => void;
}

const isChoiceType = (type: QuestionType) =>
  type === QuestionType.MultipleChoice || type === QuestionType.Checkbox;

export const BuilderQuestionCard = ({
  question,
  onRemove,
  onFieldChange,
  onOptionAdd,
  onOptionChange,
  onOptionRemove,
}: BuilderQuestionCardProps) => {
  return (
    <Card className="space-y-4">
      <div className="flex flex-col gap-4 md:flex-row">
        <div className="flex-1">
          <label className="mb-2 block text-sm font-medium text-slate-700">Question title</label>
          <Input
            onChange={(event) => onFieldChange(question.clientId, 'title', event.target.value)}
            placeholder="Question title"
            value={question.title}
          />
        </div>

        <div className="w-full md:w-56">
          <label className="mb-2 block text-sm font-medium text-slate-700">Question type</label>
          <Select
            onChange={(event) =>
              onFieldChange(question.clientId, 'type', event.target.value as QuestionType)
            }
            value={question.type}
          >
            <option value={QuestionType.Text}>Text input</option>
            <option value={QuestionType.MultipleChoice}>Multiple choice</option>
            <option value={QuestionType.Checkbox}>Checkboxes</option>
            <option value={QuestionType.Date}>Date</option>
          </Select>
        </div>
      </div>

      {isChoiceType(question.type) && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-slate-900">Options</h4>
            <Button onClick={() => onOptionAdd(question.clientId)} type="button" variant="secondary">
              Add option
            </Button>
          </div>

          <div className="space-y-2">
            {question.options.map((option, index) => (
              <div className="flex gap-3" key={`${question.clientId}-${index}`}>
                <Input
                  onChange={(event) =>
                    onOptionChange(question.clientId, index, event.target.value)
                  }
                  placeholder={`Option ${index + 1}`}
                  value={option}
                />
                <Button
                  onClick={() => onOptionRemove(question.clientId, index)}
                  type="button"
                  variant="ghost"
                >
                  Remove
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-4 md:flex-row md:items-center">
        <label className="inline-flex items-center gap-2 text-sm text-slate-700">
          <input
            checked={question.required}
            onChange={(event) =>
              onFieldChange(question.clientId, 'required', event.target.checked)
            }
            type="checkbox"
          />
          Required
        </label>

        <Button onClick={() => onRemove(question.clientId)} type="button" variant="danger">
          Remove question
        </Button>
      </div>
    </Card>
  );
};
