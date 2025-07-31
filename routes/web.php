<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

Route::get('/', function () {
    return Inertia::render('Web/Landing/index');
});

Route::get('/app', function () {
    return Inertia::render('PWA/AppLanding/index');
})->name('app.home');

Route::get('/dashboard', function () {
    return Inertia::render('Web/Dashboard/index');
})->middleware(['auth', 'verified'])->name('dashboard');


require __DIR__ . '/auth.php';
