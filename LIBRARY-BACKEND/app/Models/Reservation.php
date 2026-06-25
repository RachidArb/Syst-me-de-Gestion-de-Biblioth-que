<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Reservation extends Model
{
    protected $fillable = [
        'client_id',
        'book_id',
        'reserved_at',
        'return_date',
        'total_price',
    ];
}
