<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Booking extends Model
{
    protected $fillable = ['booking_reference','room_id','check_in','check_out','adults','children','rooms_count','guest_name','email','phone','message','status','night_count','total_amount','currency'];
    protected $casts = ['check_in' => 'date', 'check_out' => 'date', 'total_amount' => 'decimal:2'];
    public function room(): BelongsTo { return $this->belongsTo(Room::class); }
}
