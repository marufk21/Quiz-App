<?php

namespace Database\Factories;

use App\Models\QuizAttempt;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<QuizAttempt>
 */
class QuizAttemptFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'score' => 0,
            'percentage' => 0,
            'total_questions' => 0,
            'correct_answers' => 0,
            'wrong_answers' => 0,
            'status' => 'in_progress',
        ];
    }

    /**
     * Indicate that the attempt was passed.
     */
    public function passed(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'passed',
            'percentage' => fake()->numberBetween(70, 100),
            'score' => fake()->numberBetween(7, 10),
        ]);
    }

    /**
     * Indicate that the attempt was failed.
     */
    public function failed(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'failed',
            'percentage' => fake()->numberBetween(0, 69),
            'score' => fake()->numberBetween(0, 6),
        ]);
    }
}
