<?php

namespace App\Http\Requests\Quiz;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Validator;

class UpdateQuizRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title' => ['sometimes', 'required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'passing_score' => ['sometimes', 'required', 'integer', 'min:1', 'max:100'],
            'is_active' => ['boolean'],
            'questions' => ['sometimes', 'required', 'array', 'min:1'],
            'questions.*.question' => ['required_with:questions', 'string', 'max:65535'],
            'questions.*.points' => ['required_with:questions', 'integer', 'min:1', 'max:100'],
            'questions.*.options' => ['required_with:questions', 'array', 'min:2', 'max:10'],
            'questions.*.options.*.option_text' => ['required_with:questions.*.options', 'string', 'max:255'],
            'questions.*.options.*.is_correct' => ['boolean'],
        ];
    }

    /**
     * Configure the validator instance.
     */
    public function withValidator(Validator $validator): void
    {
        $validator->after(function ($validator) {
            $questions = $this->input('questions', []);

            foreach ($questions as $qIndex => $question) {
                $options = $question['options'] ?? [];
                $correctCount = collect($options)->where('is_correct', true)->count();

                if ($correctCount === 0) {
                    $validator->errors()->add(
                        "questions.{$qIndex}.options",
                        "Question " . ($qIndex + 1) . " must have exactly one correct option."
                    );
                }

                if ($correctCount > 1) {
                    $validator->errors()->add(
                        "questions.{$qIndex}.options",
                        "Question " . ($qIndex + 1) . " must have exactly one correct option."
                    );
                }
            }
        });
    }
}
