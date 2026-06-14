import { Card, CardContent, CardHeader, CardTitle } from '@/Components/ui/card';
import { Badge } from '@/Components/ui/badge';
import { RadioGroup, RadioGroupItem } from '@/Components/ui/radio-group';
import { cn } from '@/lib/utils';

export default function QuestionCard({
    question,
    questionNumber,
    selectedOptionId = null,
    showCorrectAnswer = false,
    onAnswerSelect = null,
    disabled = false,
}) {
    const isReviewMode = showCorrectAnswer || (!onAnswerSelect && selectedOptionId !== null);
    const selectedOption = question.options?.find((option) => option.id === selectedOptionId);
    const isCorrect = selectedOption?.is_correct;
    const isWrong = selectedOptionId && !isCorrect;

    return (
        <Card size="sm" className="shadow-sm">
            <CardHeader>
                <div className="flex items-start justify-between gap-3">
                    <CardTitle className="text-base font-medium">
                        {questionNumber}. {question.question}
                    </CardTitle>
                    <Badge variant="secondary" className="shrink-0">
                        {question.points} {question.points === 1 ? 'pt' : 'pts'}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent>
                {onAnswerSelect ? (
                    <RadioGroup
                        value={selectedOptionId?.toString()}
                        onValueChange={(value) => onAnswerSelect(question.id, parseInt(value))}
                        disabled={disabled}
                    >
                        {question.options?.map((option) => (
                            <label
                                key={option.id}
                                className={cn(
                                    'flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50',
                                    option.id === selectedOptionId && 'border-primary bg-primary/5',
                                    disabled && 'cursor-not-allowed opacity-60'
                                )}
                            >
                                <RadioGroupItem value={option.id.toString()} />
                                <span className="text-sm">{option.option_text}</span>
                            </label>
                        ))}
                    </RadioGroup>
                ) : (
                    <div className="space-y-2">
                        {question.options?.map((option) => {
                            const isSelected = option.id === selectedOptionId;
                            const isCorrectOption = option.is_correct;

                            return (
                                <div
                                    key={option.id}
                                    className={cn(
                                        'flex items-center gap-3 rounded-lg border p-3 text-sm',
                                        isSelected && !isReviewMode && 'border-primary bg-primary/5',
                                        isReviewMode && isCorrectOption && 'border-green-500 bg-green-50 dark:bg-green-950/20',
                                        isReviewMode && isSelected && !isCorrectOption && 'border-red-500 bg-red-50 dark:bg-red-950/20'
                                    )}
                                >
                                    <div
                                        className={cn(
                                            'flex h-4 w-4 shrink-0 items-center justify-center rounded-full border',
                                            isSelected && 'border-primary bg-primary',
                                            !isSelected && 'border-input'
                                        )}
                                    >
                                        {isSelected && (
                                            <span className="h-2 w-2 rounded-full bg-primary-foreground" />
                                        )}
                                    </div>
                                    <span>{option.option_text}</span>
                                    {isReviewMode && isCorrectOption && (
                                        <Badge variant="default" className="ml-auto text-xs">
                                            Correct
                                        </Badge>
                                    )}
                                    {isReviewMode && isSelected && !isCorrectOption && (
                                        <Badge variant="destructive" className="ml-auto text-xs">
                                            Your answer
                                        </Badge>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}

                {isReviewMode && (
                    <div className="mt-3">
                        {isCorrect && (
                            <Badge variant="default" className="text-xs">
                                Correct
                            </Badge>
                        )}
                        {isWrong && (
                            <Badge variant="destructive" className="text-xs">
                                Incorrect
                            </Badge>
                        )}
                        {selectedOptionId === null && showCorrectAnswer && (
                            <p className="text-sm text-muted-foreground">Not answered</p>
                        )}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
