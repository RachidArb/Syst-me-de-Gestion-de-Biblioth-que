<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Book;

class BookController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Book::all();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
        'title' => 'required|string',
        'author' => 'required|string',
        'isbn' => 'required|unique:books,isbn',
        'quantity' => 'required|integer',
        'price_per_day' => 'required|numeric',
        'image' => 'nullable|string',
         ]);

        return Book::create($validated);

    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        return Book::findOrFail($id);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $book = Book::findOrFail($id);

        $validated = $request->validate([
        'title' => 'required|string',
        'author' => 'required|string',
        'isbn' => 'required|unique:books,isbn,' . $id,
        'quantity' => 'required|integer',
        'price_per_day' => 'required|numeric',
        'image' => 'nullable|string',
         ]);

        $book->update($validated);
        return $book;
        

    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $book = Book::findOrFail($id);
        $book->delete();
        return response()->noContent();
    }
}
