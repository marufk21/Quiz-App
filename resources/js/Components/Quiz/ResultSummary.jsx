import { Card, CardContent, CardHeader, CardTitle } from '@/Components/ui/card';
import { Badge } from '@/Components/ui/badge';
import { Separator } from '@/Components/ui/separator';
import { cn } from '@/lib/utils';
import { Trophy, XCircle, CheckCircle, Target } from 'lucide-react';

export default function ResultSummary({ attempt }) {
    const isPassed = attempt.status === 'passed';
    const passageRate = attempt.passing_score ?? attempt.quiz?.passing_score ?? 70;

    return (
        <Card className="p-6 gap-4">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle>{attempt.quiz?.title ?? 'Quiz Results'}</CardTitle>
                    <Badge
                        variant={isPassed ? 'default' : 'destructive'}
                        className="text-sm px-3 py-1"
                    >
                        {isPassed ? (
                            <span className="flex items-center gap-1">
                                <CheckCircle className="size-4" /> Passed
                            </span>
                        ) : (
                            <span className="flex items-center gap-1">
                                <XCircle className="size-4" /> Failed
                            </span>
                        )}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="text-center">
                        <p className="text-3xl font-bold text-foreground">
                            {attempt.percentage}%
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                            <Target className="size-3 inline mr-0.5" />
                            Score
                        </p>
                    </div>

                    <div className="text-center">
                        <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                            {attempt.correct_answers}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                            <CheckCircle className="size-3 inline mr-0.5" />
                            Correct
                        </p>
                    </div>

                    <div className="text-center">
                        <p className="text-3xl font-bold text-destructive">
                            {attempt.wrong_answers}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                            <XCircle className="size-3 inline mr-0.5" />
                            Wrong
                        </p>
                    </div>

                    <div className="text-center">
                        <p className="text-3xl font-bold text-foreground">
                            {attempt.score}/{attempt.total_questions > 0
                                ? attempt.quiz?.questions?.reduce((sum, q) => sum + q.points, 0)
                                : '—'}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                            <Trophy className="size-3 inline mr-0.5" />
                            Points
                        </p>
                    </div>
                </div>

                <Separator className="my-4" />

                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <span>
                        Passing score: <strong>{passageRate}%</strong>
                    </span>
                    <span>•</span>
                    <span>
                        Total questions: <strong>{attempt.total_questions}</strong>
                    </span>
                </div>
            </CardContent>
        </Card>
    );
}
