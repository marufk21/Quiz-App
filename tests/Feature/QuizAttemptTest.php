<?php

namespace Tests\Feature;

use App\Models\Option;
use App\Models\Question;
use App\Models\Quiz;
use App\Models\QuizAttempt;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class QuizAttemptTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_submit_quiz_answers_from_dashboard_route(): void
    {
        $user = User::factory()->create();
        $quiz = Quiz::factory()->create(['passing_score' => 70]);
        $question = Question::factory()->create([
            'quiz_id' => $quiz->id,
            'points' => 5,
        ]);
        $correctOption = Option::factory()->correct()->create([
            'question_id' => $question->id,
        ]);

        Option::factory()->create([
            'question_id' => $question->id,
        ]);

        $attempt = QuizAttempt::factory()->create([
            'quiz_id' => $quiz->id,
            'user_id' => $user->id,
        ]);

        $response = $this->actingAs($user)->post(
            route('dashboard.submit', [$quiz, $attempt]),
            [
                'answers' => [
                    [
                        'question_id' => $question->id,
                        'selected_option_id' => $correctOption->id,
                    ],
                ],
            ]
        );

        $response->assertRedirect(route('dashboard.result', [$quiz, $attempt]));

        $attempt->refresh();

        $this->assertSame('passed', $attempt->status);
        $this->assertSame(5, $attempt->score);
        $this->assertSame(100, $attempt->percentage);
        $this->assertDatabaseHas('quiz_answers', [
            'quiz_attempt_id' => $attempt->id,
            'question_id' => $question->id,
            'selected_option_id' => $correctOption->id,
            'is_correct' => true,
        ]);
    }
}
