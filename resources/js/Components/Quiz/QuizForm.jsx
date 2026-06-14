import { Input } from '@/Components/ui/input';
import { Textarea } from '@/Components/ui/textarea';
import { Label } from '@/Components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/Components/ui/card';
export default function QuizForm({ data, setData, errors }) {
    return (
        <Card className="p-6 gap-4">
            <CardHeader>
                <CardTitle>Quiz Details</CardTitle>
                <CardDescription>
                    Configure the basic information for your quiz.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                        id="title"
                        value={data.title}
                        onChange={(e) => setData('title', e.target.value)}
                        placeholder="Enter quiz title"
                        aria-invalid={errors.title ? 'true' : undefined}
                    />
                    {errors.title && (
                        <p className="text-sm text-destructive">{errors.title}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                        id="description"
                        value={data.description}
                        onChange={(e) => setData('description', e.target.value)}
                        placeholder="Enter quiz description (optional)"
                        rows={3}
                        aria-invalid={errors.description ? 'true' : undefined}
                    />
                    {errors.description && (
                        <p className="text-sm text-destructive">{errors.description}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="passing_score">
                        Passing Score (%)
                    </Label>
                    <Input
                        id="passing_score"
                        type="number"
                        min="1"
                        max="100"
                        value={data.passing_score}
                        onChange={(e) => setData('passing_score', parseInt(e.target.value) || '')}
                        placeholder="70"
                        aria-invalid={errors.passing_score ? 'true' : undefined}
                    />
                    {errors.passing_score && (
                        <p className="text-sm text-destructive">{errors.passing_score}</p>
                    )}
                </div>

                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        role="switch"
                        aria-checked={data.is_active}
                        onClick={() => setData('is_active', !data.is_active)}
                        className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                            data.is_active ? 'bg-primary' : 'bg-input'
                        }`}
                    >
                        <span
                            className={`pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform ${
                                data.is_active ? 'translate-x-4' : 'translate-x-0'
                            }`}
                        />
                    </button>
                    <Label htmlFor="is_active" className="cursor-pointer" onClick={() => setData('is_active', !data.is_active)}>
                        Active (visible to users)
                    </Label>
                </div>
            </CardContent>
        </Card>
    );
}
