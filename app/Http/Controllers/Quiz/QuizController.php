<?php

namespace App\Http\Controllers\Quiz;

use App\Http\Controllers\Controller;
use App\Http\Requests\Quiz\StoreQuizRequest;
use App\Http\Requests\Quiz\UpdateQuizRequest;
use App\Models\Quiz;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;
use Inertia\Response;

class QuizController extends Controller
{
    /**
     * Display a listing of the quizzes.
     */
    public function index(): Response
    {
        $quizzes = Quiz::with('questions.options')
            ->active()
            ->latest()
            ->get()
            ->map(function ($quiz) {
                $quiz->questions_count = $quiz->questions->count();
                $quiz->total_points = $quiz->questions->sum('points');
                return $quiz;
            });

        return Inertia::render('Quiz/Index', [
            'quizzes' => $quizzes,
        ]);
    }

    /**
     * Show the form for creating a new quiz.
     */
    public function create(): Response
    {
        return Inertia::render('Quiz/Create');
    }

    /**
     * Store a newly created quiz in storage.
     */
    public function store(StoreQuizRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $quiz = DB::transaction(function () use ($validated) {
            $quiz = Quiz::create(Arr::except($validated, 'questions'));

            foreach ($validated['questions'] as $questionData) {
                $question = $quiz->questions()->create(Arr::except($questionData, 'options'));

                foreach ($questionData['options'] as $optionData) {
                    $question->options()->create($optionData);
                }
            }

            return $quiz;
        });

        return Redirect::route('dashboard.index')
            ->with('success', 'Quiz created successfully.');
    }

    /**
     * Display the specified quiz.
     */
    public function show(Quiz $quiz): Response
    {
        $quiz->load('questions.options');

        return Inertia::render('Quiz/Show', [
            'quiz' => $quiz,
        ]);
    }

    /**
     * Show the form for editing the specified quiz.
     */
    public function edit(Quiz $quiz): Response
    {
        $quiz->load('questions.options');

        return Inertia::render('Quiz/Edit', [
            'quiz' => $quiz,
        ]);
    }

    /**
     * Update the specified quiz in storage.
     */
    public function update(UpdateQuizRequest $request, Quiz $quiz): RedirectResponse
    {
        $validated = $request->validated();

        DB::transaction(function () use ($validated, $quiz) {
            $quiz->update(Arr::except($validated, 'questions'));

            // If questions are being updated, replace them entirely
            if (isset($validated['questions'])) {
                // Delete existing questions (cascades to options)
                $quiz->questions()->delete();

                foreach ($validated['questions'] as $questionData) {
                    $question = $quiz->questions()->create(Arr::except($questionData, 'options'));

                    foreach ($questionData['options'] as $optionData) {
                        $question->options()->create($optionData);
                    }
                }
            }
        });

        return Redirect::route('dashboard.index')
            ->with('success', 'Quiz updated successfully.');
    }

    /**
     * Remove the specified quiz from storage.
     */
    public function destroy(Quiz $quiz): RedirectResponse
    {
        $quiz->delete();

        return Redirect::route('dashboard.index')
            ->with('success', 'Quiz deleted successfully.');
    }
}
