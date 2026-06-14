import { Link, router } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import { Badge } from '@/Components/ui/badge';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/Components/ui/table';
import { Pencil, Trash2, Eye, Play } from 'lucide-react';

export default function QuizTable({ quizzes }) {
    const handleDelete = (quiz) => {
        if (window.confirm(`Are you sure you want to delete "${quiz.title}"?`)) {
            router.delete(route('dashboard.destroy', quiz.id));
        }
    };

    if (quizzes.length === 0) {
        return (
            <div className="px-6 py-14 text-center">
                <p className="text-lg font-medium">No quizzes yet</p>
                <p className="mt-1 text-sm text-muted-foreground">
                    Create your first quiz to start managing questions and attempts.
                </p>
                <Link href={route('dashboard.create')}>
                    <Button className="mt-4">Create Your First Quiz</Button>
                </Link>
            </div>
        );
    }

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead className="hidden sm:table-cell">Questions</TableHead>
                    <TableHead className="hidden md:table-cell">Passing Score</TableHead>
                    <TableHead className="hidden md:table-cell">Status</TableHead>
                    <TableHead className="text-end">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {quizzes.map((quiz) => (
                    <TableRow key={quiz.id}>
                        <TableCell className="font-medium">
                            <Link
                                href={route('dashboard.show', quiz.id)}
                                className="hover:underline text-foreground"
                            >
                                {quiz.title}
                            </Link>
                            {quiz.description && (
                                <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                                    {quiz.description}
                                </p>
                            )}
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                            {quiz.questions_count}
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                            {quiz.passing_score}%
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                            <Badge variant={quiz.is_active ? 'default' : 'secondary'}>
                                {quiz.is_active ? 'Active' : 'Inactive'}
                            </Badge>
                        </TableCell>
                        <TableCell className="text-end">
                            <div className="flex items-center justify-end gap-1">
                                <Link href={route('dashboard.take', quiz.id)}>
                                    <Button variant="ghost" size="icon-sm" title="Take quiz">
                                        <Play className="size-4" />
                                    </Button>
                                </Link>
                                <Link href={route('dashboard.show', quiz.id)}>
                                    <Button variant="ghost" size="icon-sm" title="View">
                                        <Eye className="size-4" />
                                    </Button>
                                </Link>
                                <Link href={route('dashboard.edit', quiz.id)}>
                                    <Button variant="ghost" size="icon-sm" title="Edit">
                                        <Pencil className="size-4" />
                                    </Button>
                                </Link>
                                <Button
                                    variant="ghost"
                                    size="icon-sm"
                                    onClick={() => handleDelete(quiz)}
                                    title="Delete"
                                >
                                    <Trash2 className="size-4 text-destructive" />
                                </Button>
                            </div>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
