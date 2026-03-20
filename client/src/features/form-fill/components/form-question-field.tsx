import { QuestionType, type Question } from '@/shared/api/graphql.generated';
import { Input } from '@/shared/ui/input';

interface FormQuestionFieldProps {
  question: Question;
  value: string | string[] | undefined;
  onChangeText: (questionId: string, value: string) => void;
  onToggleCheckbox: (questionId: string, value: string) => void;
}

export const FormQuestionField = ({
  question,
  value,
  onChangeText,
  onToggleCheckbox,
}: FormQuestionFieldProps) => {
  switch (question.type) {
    case QuestionType.Text:
      return (
        <Input
          onChange={(event) => onChangeText(question.id, event.target.value)}
          placeholder="Your answer"
          value={typeof value === 'string' ? value : ''}
        />
      );

    case QuestionType.Date:
      return (
        <Input
          onChange={(event) => onChangeText(question.id, event.target.value)}
          type="date"
          value={typeof value === 'string' ? value : ''}
        />
      );

    case QuestionType.MultipleChoice:
      return (
        <div className="space-y-3">
          {question.options.map((option) => (
            <label className="flex items-center gap-3 text-sm text-slate-700" key={option}>
              <input
                checked={value === option}
                name={question.id}
                onChange={() => onChangeText(question.id, option)}
                type="radio"
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      );

    case QuestionType.Checkbox:
      return (
        <div className="space-y-3">
          {question.options.map((option) => {
            const checked = Array.isArray(value) ? value.includes(option) : false;

            return (
              <label className="flex items-center gap-3 text-sm text-slate-700" key={option}>
                <input
                  checked={checked}
                  onChange={() => onToggleCheckbox(question.id, option)}
                  type="checkbox"
                />
                <span>{option}</span>
              </label>
            );
          })}
        </div>
      );

    default:
      return null;
  }
};
