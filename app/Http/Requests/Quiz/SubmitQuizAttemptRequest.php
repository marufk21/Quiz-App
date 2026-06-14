<?php

namespace App\Http\Requests\Quiz;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Validator;

class SubmitQuizAttemptRequest extends FormRequest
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
            'answers' => ['required', 'array', 'min:1'],
            'answers.*.question_id' => ['required', 'integer', 'exists:questions,id'],
            'answers.*.selected_option_id' => ['required', 'integer', 'exists:options,id'],
        ];
    }

    /**
     * Configure the validator instance.
     */
    public function withValidator(Validator $validator): void
    {
        $validator->after(function ($validator) {
            $answers = $this->input('answers', []);

            foreach ($answers as $index => $answer) {
                // Verify the selected option belongs to the question
                $option = \App\Models\Option::find($answer['selected_option_id'] ?? 0);

                if ($option && $option->question_id != ($answer['question_id'] ?? 0)) {
                    $validator->errors()->add(
                        "answers.{$index}.selected_option_id",
                        'The selected option does not belong to the given question.'
                    );
                }
            }
        });
    }
}
