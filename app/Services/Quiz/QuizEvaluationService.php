<?php

namespace App\Services\Quiz;

use App\Models\QuizAnswer;
use App\Models\QuizAttempt;

class QuizEvaluationService
{
    /**
     * Evaluate a quiz attempt against the submitted answers.
     *
     * Creates QuizAnswer records for each submitted answer, checks correctness,
     * calculates the total score, percentage, and determines pass/fail status.
     *
     * @param  QuizAttempt  $attempt  The quiz attempt to evaluate (must be in_progress)
     * @param  array  $answers  Array of ['question_id' => int, 'selected_option_id' => int]
     * @return QuizAttempt
     */
    public function evaluate(QuizAttempt $attempt, array $answers): QuizAttempt
    {
        $quiz = $attempt->quiz()->with('questions.options')->first();
        $totalPoints = 0;
        $earnedPoints = 0;
        $correctCount = 0;
        $totalQuestions = $quiz->questions->count();

        // Build lookup maps for efficient evaluation
        $questionMap = $quiz->questions->keyBy('id');
        $correctOptionMap = [];

        foreach ($quiz->questions as $question) {
            $correctOption = $question->options->firstWhere('is_correct', true);
            $correctOptionMap[$question->id] = $correctOption ? $correctOption->id : null;
            $totalPoints += $question->points;
        }

        // Process each submitted answer
        foreach ($answers as $answerData) {
            $questionId = $answerData['question_id'];
            $selectedOptionId = $answerData['selected_option_id'];

            $question = $questionMap->get($questionId);
            $isCorrect = false;

            if ($question && $correctOptionMap[$questionId] !== null) {
                $isCorrect = (int) $selectedOptionId === $correctOptionMap[$questionId];
            }

            if ($isCorrect) {
                $earnedPoints += $question->points;
                $correctCount++;
            }

            // Create the individual answer record
            QuizAnswer::create([
                'quiz_attempt_id' => $attempt->id,
                'question_id' => $questionId,
                'selected_option_id' => $selectedOptionId,
                'is_correct' => $isCorrect,
            ]);
        }

        $wrongCount = $totalQuestions - $correctCount;
        $percentage = $totalPoints > 0
            ? (int) round(($earnedPoints / $totalPoints) * 100)
            : 0;

        $status = $percentage >= $quiz->passing_score ? 'passed' : 'failed';

        $attempt->update([
            'score' => $earnedPoints,
            'percentage' => $percentage,
            'total_questions' => $totalQuestions,
            'correct_answers' => $correctCount,
            'wrong_answers' => $wrongCount,
            'status' => $status,
        ]);

        return $attempt->fresh();
    }
}
