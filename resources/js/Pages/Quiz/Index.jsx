import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import { BadgeCheck, HelpCircle, Plus, Trophy } from 'lucide-react';
import QuizTable from '@/Components/Quiz/QuizTable';

export default function Index({ quizzes }) {
    const { flash } = usePage().props;
    const totalQuestions = quizzes.reduce(
        (sum, quiz) => sum + (quiz.questions_count || 0),
        0
    );
    const totalPoints = quizzes.reduce(
        (sum, quiz) => sum + (quiz.total_points || 0),
        0
    );

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm text-muted-foreground">Dashboard</p>
                        <h2 className="text-2xl font-semibold leading-tight text-foreground">
                            Quiz Management
                        </h2>
                    </div>
                    <Link href={route('dashboard.create')}>
                        <Button size="sm">
                            <Plus className="size-4 mr-1" />
                            Create Quiz
                        </Button>
                    </Link>
                </div>
            }
        >
            <Head title="Quiz Dashboard" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
                    {flash?.success && (
                        <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800 dark:border-green-800 dark:bg-green-950/20 dark:text-green-400">
                            {flash.success}
                        </div>
                    )}

                    <div className="grid gap-4 sm:grid-cols-3">
                        <div className="rounded-lg border border-border/30 bg-background p-4 shadow-sm">
                            <div className="flex items-center justify-between">
                                <p className="text-sm text-muted-foreground">Active quizzes</p>
                                <BadgeCheck className="size-4 text-muted-foreground" />
                            </div>
                            <p className="mt-2 text-3xl font-semibold">{quizzes.length}</p>
                        </div>
                        <div className="rounded-lg border border-border/30 bg-background p-4 shadow-sm">
                            <div className="flex items-center justify-between">
                                <p className="text-sm text-muted-foreground">Questions</p>
                                <HelpCircle className="size-4 text-muted-foreground" />
                            </div>
                            <p className="mt-2 text-3xl font-semibold">{totalQuestions}</p>
                        </div>
                        <div className="rounded-lg border border-border/30 bg-background p-4 shadow-sm">
                            <div className="flex items-center justify-between">
                                <p className="text-sm text-muted-foreground">Total points</p>
                                <Trophy className="size-4 text-muted-foreground" />
                            </div>
                            <p className="mt-2 text-3xl font-semibold">{totalPoints}</p>
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-lg border border-border/30 bg-background shadow-sm">
                        <QuizTable quizzes={quizzes} />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
