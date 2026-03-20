import { Button } from '@/shared/ui/button';
import { Card } from '@/shared/ui/card';
import { QuestionType } from '@/shared/api/graphql.generated';

interface BuilderToolbarProps {
  onAddQuestion: (type: QuestionType) => void;
}

const actions = [
  { label: 'Add text question', type: QuestionType.Text },
  { label: 'Add multiple choice', type: QuestionType.MultipleChoice },
  { label: 'Add checkboxes', type: QuestionType.Checkbox },
  { label: 'Add date question', type: QuestionType.Date },
];

export const BuilderToolbar = ({ onAddQuestion }: BuilderToolbarProps) => (
  <Card>
    <div className="flex flex-wrap gap-3">
      {actions.map((action) => (
        <Button key={action.type} onClick={() => onAddQuestion(action.type)} type="button" variant="secondary">
          {action.label}
        </Button>
      ))}
    </div>
  </Card>
);
