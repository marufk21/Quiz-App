import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import QuestionCard from '@/Components/Quiz/QuestionCard';
import ResultSummary from '@/Components/Quiz/ResultSummary';
import ScoreCard from '@/Components/Quiz/ScoreCard';
import { ArrowLeft, RotateCcw, List } from 'lucide-react';

export default function Result({ quizAttempt }) {
    const quiz = quizAttempt.quiz;
    const answersMap = {};

    quizAttempt.quiz_answers?.forEach((answer) => {
        answersMap[answer.question_id] = answer.selected_option_id;
    });

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center gap-4">
                    <Link href={route('dashboard.index')}>
                        <Button variant="ghost" size="icon-sm">
                            <ArrowLeft className="size-5" />
                        </Button>
                    </Link>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Quiz Results
                    </h2>
                </div>
            }
        >
            <Head title={`Results: ${quiz?.title}`} />

            <div className="py-12">
                <div className="mx-auto max-w-3xl sm:px-6 lg:px-8 space-y-6">
                    {/* Summary */}
                    <ResultSummary attempt={quizAttempt} />

                    {/* Score visualization */}
                    <ScoreCard
                        percentage={quizAttempt.percentage}
                        passingScore={quiz?.passing_score || 70}
                        label="Your Score"
                    />

                    {/* Action buttons */}
                    <div className="flex justify-center gap-4">
                        <Link href={route('dashboard.show', quizAttempt.quiz_id)}>
                            <Button variant="outline">
                                <RotateCcw className="size-4 mr-2" />
                                Retake Quiz
                            </Button>
                        </Link>
                        <Link href={route('dashboard.index')}>
                            <Button variant="outline">
                                <List className="size-4 mr-2" />
                                All Quizzes
                            </Button>
                        </Link>
                    </div>

                    {/* Question review */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Review Answers</h3>
                        <div className="space-y-4">
                            {quiz?.questions?.map((question, index) => (
                                <QuestionCard
                                    key={question.id}
                                    question={question}
                                    questionNumber={index + 1}
                                    selectedOptionId={answersMap[question.id] || null}
                                    showCorrectAnswer={true}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
