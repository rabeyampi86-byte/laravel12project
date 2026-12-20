<?php

namespace Database\Seeders;

use App\Models\Room;
use Illuminate\Database\Seeder;

class RivoraRoomSeeder extends Seeder
{
    public function run(): void
    {
        $rooms = [
            ['Standard Room','standard-room',2,0,28,119,'images/rooms/1.webp'],
            ['Superior Room','superior-room',2,0,28,129,'images/rooms/2.webp'],
            ['Premier Room','premier-room',2,0,32,139,'images/rooms/3.webp'],
            ['Family Suite','family-suite',4,2,45,149,'images/rooms/4.webp'],
            ['Luxury Suite','luxury-suite',2,0,48,179,'images/rooms/5.webp'],
            ['Presidential Suite','presidential-suite',2,0,65,199,'images/rooms/6.webp'],
        ];
        foreach ($rooms as [$name,$slug,$adults,$children,$size,$price,$image]) {
            Room::updateOrCreate(['slug' => $slug], [
                'name'=>$name, 'max_adults'=>$adults, 'max_children'=>$children,
                'size_sqft'=>$size, 'price_per_night'=>$price, 'currency'=>'USD',
                'inventory'=>5, 'image'=>$image, 'is_active'=>true,
            ]);
        }
    }
}
