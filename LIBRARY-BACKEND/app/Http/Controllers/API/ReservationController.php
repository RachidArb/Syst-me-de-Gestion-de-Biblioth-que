<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Reservation;
use App\Models\Book;
use Carbon\Carbon;

class ReservationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Reservation::all();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'client_id' => 'required|exists:users,id',
            'book_id' => 'required|exists:books,id',
            'reserved_at' => 'required|date',
            'return_date' => 'required|date|after:reserved_at',
         ]);

        $book = Book::findOrFail($validated['book_id']);

        if (!$book->isAvailable($validated['reserved_at'], $validated['return_date'])) {
            return response()->json([
                'message' => 'Book not available in this period'
            ], 400);
        }

        $days = Carbon::parse($validated['reserved_at'])
            ->diffInDays($validated['return_date']);

        $totalPrice = $days * $book->price_per_day;

        $reservation = Reservation::create([
            'client_id' => $validated['client_id'],
            'book_id' => $validated['book_id'],
            'reserved_at' => $validated['reserved_at'],
            'return_date' => $validated['return_date'],
            'total_price' => $totalPrice,
        ]);

        return $reservation;
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {   
        return Reservation::findOrFail($id);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $reservation = Reservation::findOrFail($id);

        $validated = $request->validate([
            'client_id' => 'required|exists:users,id',
            'book_id' => 'required|exists:books,id',
            'reserved_at' => 'required|date',
            'return_date' => 'required|date|after:reserved_at',
        ]);

        $book = Book::findOrFail($validated['book_id']);

        if (!$book->isAvailable($validated['reserved_at'], $validated['return_date'])) {
            return response()->json([
                'message' => 'Book not available in this period'
            ], 400);
        }

        $days = Carbon::parse($validated['reserved_at'])
            ->diffInDays($validated['return_date']);

        $totalPrice = $days * $book->price_per_day;

        $reservation->update([
            'client_id' => $validated['client_id'],
            'book_id' => $validated['book_id'],
            'reserved_at' => $validated['reserved_at'],
            'return_date' => $validated['return_date'],
            'total_price' => $totalPrice,
        ]);

        return $reservation;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $reservation = Reservation::findOrFail($id);
        $reservation->delete();
        return response()->noContent();
    }
}
