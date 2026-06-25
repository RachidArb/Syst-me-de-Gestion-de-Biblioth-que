<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('books', function (Blueprint $table) {
            $table->id();
            $table->string("ISBN")->unique();
            $table->string('title');
            $table->string('author');
            $table->integer('quantity')->default(1);
            $table->decimal('price_per_day', 8, 2)->default(0);
            $table->string('image')->nullable()->default('default-book.png');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('books');
    }
};
