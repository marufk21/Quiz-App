import { Head, Link, usePage } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import {
    PencilRuler,
    PlayCircle,
    Zap,
    BarChart3,
    ArrowRight,
    CheckCircle,
} from 'lucide-react';

const features = [
    {
        icon: PencilRuler,
        title: 'Create Quizzes',
        description:
            'Build custom quizzes with multiple question types. Add options, set points, and organize questions your way.',
    },
    {
        icon: PlayCircle,
        title: 'Take Quizzes',
        description:
            'Browse available quizzes and test your knowledge. Track your progress and see how you improve over time.',
    },
    {
        icon: Zap,
        title: 'Instant Results',
        description:
            'Get detailed results immediately after submission. See which answers were correct and learn from mistakes.',
    },
    {
        icon: BarChart3,
        title: 'Score Tracking',
        description:
            'Monitor your performance across all attempts. View your history and watch your scores improve.',
    },
];

const stats = [
    { label: 'Total Quizzes', value: '24+' },
    { label: 'Total Questions', value: '500+' },
    { label: 'Total Attempts', value: '1,200+' },
];

export default function Welcome({ auth }) {
    return (
        <>
            <Head title="Welcome" />

            <div className="flex min-h-screen flex-col bg-background text-foreground">
                {/* ── Header / Navigation ── */}
                <header className="sticky top-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                        <Link
                            href="/"
                            className="flex items-center gap-2 font-bold text-xl tracking-tight"
                        >
                            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-bold">
                                Q
                            </span>
                            Quiz App
                        </Link>

                        <nav className="flex items-center gap-3">
                            {auth.user ? (
                                <Link href={route('dashboard.index')}>
                                    <Button>Go to Quizzes</Button>
                                </Link>
                            ) : (
                                <>
                                    <Link href={route('login')}>
                                        <Button variant="ghost">Log in</Button>
                                    </Link>
                                    <Link href={route('register')}>
                                        <Button>Get Started</Button>
                                    </Link>
                                </>
                            )}
                        </nav>
                    </div>
                </header>

                {/* ── Hero Section ── */}
                <section className="relative overflow-hidden">
                    <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
                        <div className="mx-auto max-w-3xl text-center">
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-4 py-1.5 text-sm font-medium text-muted-foreground">
                                <CheckCircle className="size-4 text-green-500" />
                                Free &amp; Open Source Quiz Platform
                            </div>

                            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                                Create, Share &amp; Take
                                <span className="mt-2 block text-primary">
                                    Amazing Quizzes
                                </span>
                            </h1>

                            <p className="mt-6 text-lg leading-8 text-muted-foreground sm:text-xl">
                                Quiz App makes it easy to build interactive
                                quizzes, share them with others, and track
                                results — all in one place.
                            </p>

                            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                                {auth.user ? (
                                    <Link href={route('dashboard.index')}>
                                        <Button size="lg">
                                            Go to Quizzes
                                            <ArrowRight className="ml-2 size-4" />
                                        </Button>
                                    </Link>
                                ) : (
                                    <>
                                        <Link href={route('register')}>
                                            <Button size="lg">
                                                Get Started
                                                <ArrowRight className="ml-2 size-4" />
                                            </Button>
                                        </Link>
                                        <Link href={route('login')}>
                                            <Button
                                                variant="outline"
                                                size="lg"
                                            >
                                                Log in
                                            </Button>
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Background gradient decoration */}
                    <div className="absolute inset-0 -z-10 overflow-hidden">
                        <div className="absolute left-1/2 top-0 -translate-x-1/2">
                            <div className="h-[600px] w-[800px] rounded-full bg-gradient-to-b from-primary/10 via-primary/5 to-transparent blur-3xl" />
                        </div>
                    </div>
                </section>

                {/* ── Features Section ── */}
                <section className="border-t border-border/40 bg-muted/30 py-24 sm:py-32">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mx-auto max-w-2xl text-center">
                            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                Everything you need to run quizzes
                            </h2>
                            <p className="mt-4 text-lg text-muted-foreground">
                                A complete platform for creating, managing, and
                                taking quizzes with instant feedback.
                            </p>
                        </div>

                        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                            {features.map((feature) => (
                                <div
                                    key={feature.title}
                                    className="group relative rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
                                >
                                    <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <feature.icon className="size-6" />
                                    </div>
                                    <h3 className="mt-4 text-lg font-semibold">
                                        {feature.title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                        {feature.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── Statistics Section ── */}
                <section className="py-24 sm:py-32">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mx-auto max-w-2xl text-center">
                            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                Trusted by learners everywhere
                            </h2>
                            <p className="mt-4 text-lg text-muted-foreground">
                                Our growing community of quiz creators and
                                participants.
                            </p>
                        </div>

                        <div className="mt-16 grid gap-8 sm:grid-cols-3">
                            {stats.map((stat) => (
                                <div
                                    key={stat.label}
                                    className="relative rounded-2xl border border-border bg-card p-8 text-center shadow-sm"
                                >
                                    <div className="text-4xl font-bold tracking-tight text-primary">
                                        {stat.value}
                                    </div>
                                    <div className="mt-2 text-sm font-medium text-muted-foreground">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── Call to Action ── */}
                <section className="border-t border-border/40 bg-muted/30 py-24 sm:py-32">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-16 text-center shadow-xl sm:px-16 sm:py-24">
                            <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
                                Ready to start creating quizzes?
                            </h2>
                            <p className="mx-auto mt-4 max-w-xl text-lg text-primary-foreground/80">
                                Join now and create your first quiz in minutes.
                                It's free and always will be.
                            </p>
                            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                                {auth.user ? (
                                    <Link href={route('dashboard.create')}>
                                        <Button
                                            variant="secondary"
                                            size="lg"
                                        >
                                            Create a Quiz
                                            <ArrowRight className="ml-2 size-4" />
                                        </Button>
                                    </Link>
                                ) : (
                                    <Link href={route('register')}>
                                        <Button
                                            variant="secondary"
                                            size="lg"
                                        >
                                            Start Creating Quizzes
                                            <ArrowRight className="ml-2 size-4" />
                                        </Button>
                                    </Link>
                                )}
                            </div>

                            {/* Background decoration */}
                            <div className="absolute -right-20 -top-20 size-64 rounded-full bg-primary-foreground/10 blur-2xl" />
                            <div className="absolute -bottom-20 -left-20 size-64 rounded-full bg-primary-foreground/10 blur-2xl" />
                        </div>
                    </div>
                </section>

                {/* ── Footer ── */}
                <footer className="border-t border-border/40 py-8">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                            <p className="text-sm text-muted-foreground">
                                &copy; {new Date().getFullYear()} Quiz App. All
                                rights reserved.
                            </p>
                            <div className="flex items-center gap-6">
                                {!auth.user && (
                                    <>
                                        <Link
                                            href={route('login')}
                                            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            Log in
                                        </Link>
                                        <Link
                                            href={route('register')}
                                            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            Register
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
