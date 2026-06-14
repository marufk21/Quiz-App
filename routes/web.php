<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Quiz\QuizAttemptController;
use App\Http\Controllers\Quiz\QuizController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
    ]);
});

Route::middleware(['auth', 'verified'])->prefix('dashboard')->name('dashboard.')->group(function () {
    Route::get('/', [QuizController::class, 'index'])->name('index');
    Route::get('/create', [QuizController::class, 'create'])->name('create');
    Route::post('/', [QuizController::class, 'store'])->name('store');
    Route::get('/{quiz}', [QuizController::class, 'show'])->name('show');
    Route::get('/{quiz}/edit', [QuizController::class, 'edit'])->name('edit');
    Route::put('/{quiz}', [QuizController::class, 'update'])->name('update');
    Route::delete('/{quiz}', [QuizController::class, 'destroy'])->name('destroy');
    Route::get('/{quiz}/take', [QuizAttemptController::class, 'take'])->name('take');
    Route::post('/{quiz}/attempt/{quizAttempt}/submit', [QuizAttemptController::class, 'submit'])->name('submit');
    Route::get('/{quiz}/result/{quizAttempt}', [QuizAttemptController::class, 'result'])->name('result');
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
