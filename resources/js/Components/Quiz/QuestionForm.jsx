import { Input } from '@/Components/ui/input';
import { Textarea } from '@/Components/ui/textarea';
import { Label } from '@/Components/ui/label';
import { Button } from '@/Components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/Components/ui/card';
import { Separator } from '@/Components/ui/separator';
import OptionForm from '@/Components/Quiz/OptionForm';
import { Trash2, Plus } from 'lucide-react';

export default function QuestionForm({
    index,
    question,
    onChange,
    onRemove,
    errors,
}) {
    const handleQuestionChange = (field, value) => {
        onChange(index, { ...question, [field]: value });
    };

    const handleOptionChange = (optionIndex, value) => {
        const newOptions = question.options.map((opt, i) =>
            i === optionIndex ? { ...opt, option_text: value } : opt
        );
        handleQuestionChange('options', newOptions);
    };

    const handleCorrectOption = (optionIndex) => {
        const newOptions = question.options.map((opt, i) => ({
            ...opt,
            is_correct: i === optionIndex,
        }));
        handleQuestionChange('options', newOptions);
    };

    const addOption = () => {
        const newOptions = [
            ...question.options,
            { option_text: '', is_correct: false },
        ];
        handleQuestionChange('options', newOptions);
    };

    const removeOption = (optionIndex) => {
        const newOptions = question.options.filter((_, i) => i !== optionIndex);
        handleQuestionChange('options', newOptions);
    };

    const qErrors = errors[`questions.${index}`] || {};

    return (
        <Card className="p-6 gap-4">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle>Question {index + 1}</CardTitle>
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={onRemove}
                        title="Remove question"
                    >
                        <Trash2 className="size-4 text-destructive" />
                    </Button>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor={`question-${index}`}>Question Text</Label>
                    <Textarea
                        id={`question-${index}`}
                        value={question.question}
                        onChange={(e) => handleQuestionChange('question', e.target.value)}
                        placeholder="Enter your question"
                        rows={2}
                        aria-invalid={qErrors.question ? 'true' : undefined}
                    />
                    {qErrors.question && (
                        <p className="text-sm text-destructive">{qErrors.question}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor={`points-${index}`}>Points</Label>
                    <Input
                        id={`points-${index}`}
                        type="number"
                        min="1"
                        max="100"
                        value={question.points}
                        onChange={(e) =>
                            handleQuestionChange('points', parseInt(e.target.value) || 1)
                        }
                        className="w-24"
                        aria-invalid={qErrors.points ? 'true' : undefined}
                    />
                    {qErrors.points && (
                        <p className="text-sm text-destructive">{qErrors.points}</p>
                    )}
                </div>

                <Separator />

                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <Label>Options</Label>
                        <span className="text-xs text-muted-foreground">
                            Select the radio button for the correct answer
                        </span>
                    </div>

                    {qErrors.options && (
                        <p className="text-sm text-destructive">{qErrors.options}</p>
                    )}

                    {question.options.map((option, oIndex) => (
                        <OptionForm
                            key={oIndex}
                            questionIndex={index}
                            option={option}
                            optionIndex={oIndex}
                            correctOptionIndex={question.options.findIndex(
                                (o) => o.is_correct
                            )}
                            onChange={(value) => handleOptionChange(oIndex, value)}
                            onRemove={() => removeOption(oIndex)}
                            onCorrectChange={handleCorrectOption}
                            errors={errors}
                        />
                    ))}

                    <Button
                        variant="outline"
                        size="sm"
                        onClick={addOption}
                        className="mt-2"
                    >
                        <Plus className="size-4 mr-1" />
                        Add Option
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
