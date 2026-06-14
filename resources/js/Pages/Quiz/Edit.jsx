import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import { Separator } from '@/Components/ui/separator';
import QuizForm from '@/Components/Quiz/QuizForm';
import QuestionForm from '@/Components/Quiz/QuestionForm';
import { Alert, AlertDescription } from '@/Components/ui/alert';
import { Plus, ArrowLeft, AlertTriangle } from 'lucide-react';

export default function Edit({ quiz }) {
    const { data, setData, put, processing, errors } = useForm({
        title: quiz.title,
        description: quiz.description || '',
        passing_score: quiz.passing_score,
        is_active: quiz.is_active,
        questions: quiz.questions?.map((q) => ({
            question: q.question,
            points: q.points,
            options: q.options?.map((o) => ({
                option_text: o.option_text,
                is_correct: o.is_correct,
            })) || [],
        })) || [],
    });

    const handleQuestionChange = (index, updatedQuestion) => {
        const newQuestions = data.questions.map((q, i) =>
            i === index ? updatedQuestion : q
        );
        setData('questions', newQuestions);
    };

    const addQuestion = () => {
        setData('questions', [
            ...data.questions,
            {
                question: '',
                points: 1,
                options: [
                    { option_text: '', is_correct: false },
                    { option_text: '', is_correct: false },
                ],
            },
        ]);
    };

    const removeQuestion = (index) => {
        setData(
            'questions',
            data.questions.filter((_, i) => i !== index)
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('dashboard.update', quiz.id));
    };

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
                            Edit Quiz
                        </h2>
                    </div>
                </div>
            }
        >
            <Head title={`Edit ${quiz.title}`} />

            <div className="py-12">
                <div className="mx-auto max-w-3xl sm:px-6 lg:px-8">
                    <Alert className="mb-6">
                        <AlertTriangle className="size-4" />
                        <AlertDescription>
                            Editing questions will reset any existing quiz attempts. Proceed with caution.
                        </AlertDescription>
                    </Alert>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <QuizForm data={data} setData={setData} errors={errors} />

                        <Separator />

                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-semibold">Questions</h3>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={addQuestion}
                                >
                                    <Plus className="size-4 mr-1" />
                                    Add Question
                                </Button>
                            </div>

                            {errors.questions && (
                                <p className="text-sm text-destructive">{errors.questions}</p>
                            )}

                            {data.questions.map((question, index) => (
                                <QuestionForm
                                    key={index}
                                    index={index}
                                    question={question}
                                    onChange={handleQuestionChange}
                                    onRemove={() => removeQuestion(index)}
                                    errors={errors}
                                />
                            ))}
                        </div>

                        <div className="flex items-center justify-end gap-4">
                            <Link href={route('dashboard.index')}>
                                <Button variant="outline" type="button">
                                    Cancel
                                </Button>
                            </Link>
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Saving...' : 'Update Quiz'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
