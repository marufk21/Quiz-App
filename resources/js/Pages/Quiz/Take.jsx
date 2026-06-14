import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, usePage } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/Components/ui/card';
import { Separator } from '@/Components/ui/separator';
import QuestionCard from '@/Components/Quiz/QuestionCard';
import { Alert, AlertDescription } from '@/Components/ui/alert';
import { Skeleton } from '@/Components/ui/skeleton';
import { ArrowLeft, Send, AlertTriangle } from 'lucide-react';
import { Link } from '@inertiajs/react';
import { useState } from 'react';

export default function Take({ quizAttempt }) {
    const quiz = quizAttempt.quiz;
    const questions = quiz?.questions || [];
    const { errors = {} } = usePage().props;

    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleAnswerSelect = (questionId, optionId) => {
        setSelectedAnswers((prev) => ({
            ...prev,
            [questionId]: optionId,
        }));
    };

    const answeredCount = Object.keys(selectedAnswers).length;
    const allAnswered = answeredCount === questions.length;

    const handleSubmit = () => {
        if (!allAnswered) {
            return;
        }

        const answers = Object.entries(selectedAnswers).map(([questionId, optionId]) => ({
            question_id: parseInt(questionId),
            selected_option_id: optionId,
        }));

        router.post(route('dashboard.submit', [quiz.id, quizAttempt.id]), {
            answers,
        }, {
            preserveScroll: true,
            onStart: () => setIsSubmitting(true),
            onFinish: () => setIsSubmitting(false),
        });
    };

    if (!quiz || questions.length === 0) {
        return (
            <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Loading...</h2>}>
                <Head title="Take Quiz" />
                <div className="py-12">
                    <div className="mx-auto max-w-3xl sm:px-6 lg:px-8 space-y-4">
                        <Skeleton className="h-8 w-64" />
                        <Skeleton className="h-40 w-full" />
                        <Skeleton className="h-40 w-full" />
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href={route('dashboard.show', quiz.id)}>
                            <Button variant="ghost" size="icon-sm">
                                <ArrowLeft className="size-5" />
                            </Button>
                        </Link>
                        <h2 className="text-xl font-semibold leading-tight text-gray-800">
                            {quiz.title}
                        </h2>
                    </div>
                </div>
            }
        >
            <Head title={`Take Quiz: ${quiz.title}`} />

            <div className="py-8">
                <div className="mx-auto max-w-3xl space-y-6 px-4 sm:px-6 lg:px-8">
                    <Card className="sticky top-4 z-10 shadow-sm">
                        <CardContent className="py-4">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">
                                    Progress: {answeredCount} of {questions.length} answered
                                </span>
                                <span className="font-medium">
                                    {Math.round((answeredCount / questions.length) * 100)}%
                                </span>
                            </div>
                            <div className="mt-2 h-2 w-full rounded-full bg-muted">
                                <div
                                    className="h-full rounded-full bg-primary transition-all duration-300"
                                    style={{
                                        width: `${(answeredCount / questions.length) * 100}%`,
                                    }}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {!allAnswered && (
                        <Alert>
                            <AlertTriangle className="size-4" />
                            <AlertDescription>
                                Please answer all questions before submitting.
                            </AlertDescription>
                        </Alert>
                    )}

                    <div className="space-y-4">
                        {questions.map((question, index) => (
                            <QuestionCard
                                key={question.id}
                                question={question}
                                questionNumber={index + 1}
                                selectedOptionId={selectedAnswers[question.id] || null}
                                onAnswerSelect={handleAnswerSelect}
                                disabled={isSubmitting}
                            />
                        ))}
                    </div>

                    {errors.answers && (
                        <Alert variant="destructive">
                            <AlertTriangle className="size-4" />
                            <AlertDescription>{errors.answers}</AlertDescription>
                        </Alert>
                    )}

                    <div className="sticky bottom-0 -mx-4 border-t bg-background/95 px-4 py-4 backdrop-blur sm:mx-0 sm:rounded-lg sm:border sm:shadow-sm">
                        <Button
                            className="w-full sm:w-auto"
                            size="lg"
                            onClick={handleSubmit}
                            disabled={isSubmitting || !allAnswered}
                        >
                            <Send className="size-4 mr-2" />
                            {isSubmitting ? 'Submitting...' : 'Submit Quiz'}
                        </Button>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
