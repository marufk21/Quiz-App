import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/Components/ui/card';
import { Badge } from '@/Components/ui/badge';
import { Separator } from '@/Components/ui/separator';
import QuestionCard from '@/Components/Quiz/QuestionCard';
import { ArrowLeft, Play, Clock, HelpCircle, Trophy } from 'lucide-react';

export default function Show({ quiz }) {
    const totalPoints = quiz.questions?.reduce((sum, q) => sum + q.points, 0) || 0;

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href={route('dashboard.index')}>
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
            <Head title={quiz.title} />

            <div className="py-12">
                <div className="mx-auto max-w-3xl sm:px-6 lg:px-8 space-y-6">
                    {/* Quiz Info Card */}
                    <Card className="p-6 gap-4">
                        <CardHeader>
                            <CardTitle>{quiz.title}</CardTitle>
                            {quiz.description && (
                                <p className="text-sm text-muted-foreground">
                                    {quiz.description}
                                </p>
                            )}
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-3 gap-4 text-center">
                                <div>
                                    <HelpCircle className="size-5 mx-auto text-muted-foreground mb-1" />
                                    <p className="text-2xl font-bold">
                                        {quiz.questions?.length || 0}
                                    </p>
                                    <p className="text-xs text-muted-foreground">Questions</p>
                                </div>
                                <div>
                                    <Trophy className="size-5 mx-auto text-muted-foreground mb-1" />
                                    <p className="text-2xl font-bold">{totalPoints}</p>
                                    <p className="text-xs text-muted-foreground">Total Points</p>
                                </div>
                                <div>
                                    <Clock className="size-5 mx-auto text-muted-foreground mb-1" />
                                    <p className="text-2xl font-bold">{quiz.passing_score}%</p>
                                    <p className="text-xs text-muted-foreground">Passing Score</p>
                                </div>
                            </div>

                            <div className="flex justify-center mt-6">
                                <Link href={route('dashboard.take', quiz.id)}>
                                    <Button size="lg">
                                        <Play className="size-4 mr-2" />
                                        Start Quiz
                                    </Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Question Preview */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <HelpCircle className="size-5" />
                            Questions Preview
                        </h3>
                        <div className="space-y-4">
                            {quiz.questions?.map((question, index) => (
                                <QuestionCard
                                    key={question.id}
                                    question={question}
                                    questionNumber={index + 1}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
