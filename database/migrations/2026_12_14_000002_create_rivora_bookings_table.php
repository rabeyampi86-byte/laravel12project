<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('bookings', function (Blueprint $table) {
            $table->id(); $table->string('booking_reference')->unique();
            $table->foreignId('room_id')->constrained()->cascadeOnDelete();
            $table->date('check_in'); $table->date('check_out');
            $table->unsignedTinyInteger('adults'); $table->unsignedTinyInteger('children')->default(0);
            $table->unsignedTinyInteger('rooms_count')->default(1); $table->string('guest_name');
            $table->string('email'); $table->string('phone', 40); $table->text('message')->nullable();
            $table->string('status')->default('pending'); $table->unsignedSmallInteger('night_count');
            $table->decimal('total_amount', 12, 2)->default(0); $table->string('currency', 3)->default('USD');
            $table->timestamps(); $table->index(['room_id','check_in','check_out','status']);
        });
    }
    public function down(): void { Schema::dropIfExists('bookings'); }
};
