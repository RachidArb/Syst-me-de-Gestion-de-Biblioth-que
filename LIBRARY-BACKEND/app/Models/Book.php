<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Reservation;

class Book extends Model
{
   protected $fillable = [
    'title',
    'author',
    'isbn',
    'quantity',
    'price_per_day',
    'image'
];

public function isAvailable($start, $end)
{
    
    if ($this->quantity > 0) {
        return true;
    }

    return Reservation::where('book_id', $this->id)
        ->where('return_date', '<=', $start)
        ->exists();
    }
}
