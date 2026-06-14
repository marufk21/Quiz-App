<?php

namespace Database\Seeders;

use App\Models\Option;
use App\Models\Question;
use App\Models\Quiz;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        // Create sample quizzes with questions and options
        $quiz = Quiz::factory()->create([
            'title' => 'Laravel Basics',
            'description' => 'Test your knowledge of Laravel fundamentals including routing, Eloquent, and Blade templating.',
            'passing_score' => 60,
            'is_active' => true,
        ]);

        $questions = [
            [
                'question' => 'What command is used to create a new Laravel project?',
                'points' => 10,
                'options' => [
                    ['option_text' => 'laravel new project', 'is_correct' => false],
                    ['option_text' => 'composer create-project laravel/laravel', 'is_correct' => true],
                    ['option_text' => 'php artisan new project', 'is_correct' => false],
                    ['option_text' => 'npm create laravel', 'is_correct' => false],
                ],
            ],
            [
                'question' => 'Which directory contains Eloquent models in a Laravel application?',
                'points' => 10,
                'options' => [
                    ['option_text' => 'app/Http/Models', 'is_correct' => false],
                    ['option_text' => 'app/Models', 'is_correct' => true],
                    ['option_text' => 'app/Entities', 'is_correct' => false],
                    ['option_text' => 'database/models', 'is_correct' => false],
                ],
            ],
            [
                'question' => 'What is the default session driver in Laravel?',
                'points' => 10,
                'options' => [
                    ['option_text' => 'file', 'is_correct' => false],
                    ['option_text' => 'database', 'is_correct' => false],
                    ['option_text' => 'cookie', 'is_correct' => false],
                    ['option_text' => 'file', 'is_correct' => false],
                ],
            ],
        ];

        // Note: The default session driver varies by Laravel version.
        // Override option for question 3 to have a correct answer.
        $questions[2]['options'][0]['is_correct'] = true; // "file" is typically default

        foreach ($questions as $qData) {
            $question = Question::factory()->create([
                'quiz_id' => $quiz->id,
                'question' => $qData['question'],
                'points' => $qData['points'],
            ]);

            foreach ($qData['options'] as $oData) {
                Option::factory()->create([
                    'question_id' => $question->id,
                    'option_text' => $oData['option_text'],
                    'is_correct' => $oData['is_correct'],
                ]);
            }
        }

        // Create a few more quizzes with randomized questions via factories
        Quiz::factory(3)
            ->has(
                Question::factory(4)
                    ->has(Option::factory(3))
                    ->has(Option::factory()->correct())
            )
            ->create();
    }
}
