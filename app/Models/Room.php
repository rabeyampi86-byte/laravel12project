<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Room extends Model
{
    protected $fillable = ['name','slug','description','max_adults','max_children','size_sqft','price_per_night','currency','inventory','image','is_active','sort_order'];
    protected $casts = ['price_per_night' => 'decimal:2', 'is_active' => 'boolean'];
    public function bookings(): HasMany { return $this->hasMany(Booking::class); }
}
