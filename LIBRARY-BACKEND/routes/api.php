<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\BookController;
use App\Http\Controllers\Api\ReservationController;
use App\Http\Controllers\Api\UserController;


Route::middleware(['auth:sanctum'])->get('/user', function (Request $request) {
    return $request->user();
});

Route::group(['middleware' => 'auth:sanctum'], function () {
Route::apiResources([
    'books'=>BookController::class,
    'reservations'=>ReservationController::class,
    'clients'=>UserController::class,
]);
} );

require __DIR__.'/auth.php';