import { Card, CardContent, CardHeader, CardTitle } from '@/Components/ui/card';
import { cn } from '@/lib/utils';

export default function ScoreCard({
    percentage,
    passingScore,
    label = 'Your Score',
}) {
    const isPassed = percentage >= passingScore;
    const radius = 54;
    const circumference = 2 * Math.PI * radius;
    const filled = (percentage / 100) * circumference;

    return (
        <Card className="p-6 gap-4 text-center">
            <CardHeader>
                <CardTitle>{label}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="relative mx-auto w-36 h-36">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
                        {/* Background circle */}
                        <circle
                            cx="64"
                            cy="64"
                            r={radius}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="10"
                            className="text-muted/20"
                        />
                        {/* Progress circle */}
                        <circle
                            cx="64"
                            cy="64"
                            r={radius}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="10"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={circumference - filled}
                            className={cn(
                                'transition-all duration-1000 ease-out',
                                isPassed ? 'text-green-500' : 'text-destructive'
                            )}
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span
                            className={cn(
                                'text-3xl font-bold',
                                isPassed ? 'text-green-600 dark:text-green-400' : 'text-destructive'
                            )}
                        >
                            {percentage}%
                        </span>
                        <span className="text-xs text-muted-foreground">
                            Pass: {passingScore}%
                        </span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
