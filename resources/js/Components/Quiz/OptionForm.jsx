import { Input } from '@/Components/ui/input';
import { Button } from '@/Components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/Components/ui/radio-group';
import { Trash2 } from 'lucide-react';

export default function OptionForm({
    questionIndex,
    option,
    optionIndex,
    correctOptionIndex,
    onChange,
    onRemove,
    onCorrectChange,
    errors,
}) {
    const path = `questions.${questionIndex}.options.${optionIndex}`;
    const errorKey = `${path}.option_text`;

    return (
        <div className="flex items-start gap-3 py-2">
            <div className="mt-2">
                <RadioGroup
                    value={option.is_correct ? optionIndex.toString() : undefined}
                    onValueChange={(val) => onCorrectChange(parseInt(val))}
                >
                    <RadioGroupItem value={optionIndex.toString()} />
                </RadioGroup>
            </div>

            <div className="flex-1 space-y-1">
                <Input
                    value={option.option_text}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={`Option ${optionIndex + 1}`}
                    aria-invalid={errors[errorKey] ? 'true' : undefined}
                />
                {errors[errorKey] && (
                    <p className="text-sm text-destructive">{errors[errorKey]}</p>
                )}
            </div>

            <Button
                variant="ghost"
                size="icon-sm"
                onClick={onRemove}
                className="mt-1 shrink-0"
                title="Remove option"
            >
                <Trash2 className="size-4 text-destructive" />
            </Button>
        </div>
    );
}
