<?php

namespace App\Http\Controllers\Quiz;

use App\Http\Controllers\Controller;
use App\Http\Requests\Quiz\SubmitQuizAttemptRequest;
use App\Models\Quiz;
use App\Models\QuizAttempt;
use App\Services\Quiz\QuizEvaluationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;
use Inertia\Response;

class QuizAttemptController extends Controller
{
    /**
     * Show the quiz taking page.
     */
    public function take(Quiz $quiz): Response
    {
        $user = request()->user();

        $quizAttempt = QuizAttempt::query()
            ->where('quiz_id', $quiz->id)
            ->where('user_id', $user->id)
            ->where('status', 'in_progress')
            ->latest()
            ->first();

        if (!$quizAttempt) {
            $quizAttempt = QuizAttempt::create([
                'quiz_id' => $quiz->id,
                'user_id' => $user->id,
                'status' => 'in_progress',
            ]);
        }

        $quizAttempt->load('quiz.questions.options');

        return Inertia::render('Quiz/Take', [
            'quizAttempt' => $quizAttempt,
        ]);
    }

    /**
     * Submit answers for a quiz attempt and evaluate.
     */
    public function submit(
        SubmitQuizAttemptRequest $request,
        Quiz $quiz,
        QuizAttempt $quizAttempt,
        QuizEvaluationService $evaluationService
    ): RedirectResponse {
        // Ensure the attempt belongs to the authenticated user
        $this->authorizeAttempt($quizAttempt);
        $this->authorizeQuizAttempt($quiz, $quizAttempt);

        // Prevent re-submission of completed attempts
        if (!$quizAttempt->isInProgress()) {
            return Redirect::route('dashboard.result', [$quiz, $quizAttempt]);
        }

        $answers = $request->validated()['answers'];

        $evaluationService->evaluate($quizAttempt, $answers);

        return Redirect::route('dashboard.result', [$quiz, $quizAttempt]);
    }

    /**
     * Show the quiz result page.
     */
    public function result(Quiz $quiz, QuizAttempt $quizAttempt): Response|RedirectResponse
    {
        // Ensure the attempt belongs to the authenticated user
        $this->authorizeAttempt($quizAttempt);
        $this->authorizeQuizAttempt($quiz, $quizAttempt);

        // Don't show results for in-progress attempts
        if ($quizAttempt->isInProgress()) {
            return Redirect::route('dashboard.take', $quiz);
        }

        $quizAttempt->load([
            'quiz.questions.options',
            'quizAnswers.question',
            'quizAnswers.selectedOption',
        ]);

        return Inertia::render('Quiz/Result', [
            'quizAttempt' => $quizAttempt,
        ]);
    }

    /**
     * Authorize that the quiz attempt belongs to the authenticated user.
     */
    protected function authorizeAttempt(QuizAttempt $quizAttempt): void
    {
        if ($quizAttempt->user_id !== request()->user()->id) {
            abort(403, 'You are not authorized to view this quiz attempt.');
        }
    }

    /**
     * Authorize that the quiz attempt belongs to the routed quiz.
     */
    protected function authorizeQuizAttempt(Quiz $quiz, QuizAttempt $quizAttempt): void
    {
        if ($quizAttempt->quiz_id !== $quiz->id) {
            abort(404);
        }
    }
}
