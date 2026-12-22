<?php

namespace App\Http\Controllers;

use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class RoomAvailabilityController extends Controller
{
    public function checkAvailability(Request $request)
    {
        // Validate form data
        $validated = $request->validate([
            'checkin' => 'required|date|after_or_equal:today',
            'checkout' => 'required|date|after:checkin',
            'rooms' => 'required|integer|min:1|max:10',
            'guests' => 'required|integer|min:1|max:10',
        ]);

        $checkin = $validated['checkin'];
        $checkout = $validated['checkout'];
        $roomsRequired = $validated['rooms'];
        $guests = $validated['guests'];

        // Calculate night count
        $nights = Carbon::parse($checkin)
            ->diffInDays(Carbon::parse($checkout));

        // Get booked room quantities for overlapping dates
        $bookedCounts = DB::table('bookings')
            ->select(
                'room_id',
                DB::raw('SUM(rooms_count) as booked_rooms')
            )
            ->whereIn('status', ['pending', 'confirmed'])
            ->where('check_in', '<', $checkout)
            ->where('check_out', '>', $checkin)
            ->groupBy('room_id')
            ->pluck('booked_rooms', 'room_id');

        // Get active room types
        $roomTypes = DB::table('rooms')
            ->where('is_active', 1)
            ->orderBy('sort_order')
            ->get();

        $availableRooms = [];

        foreach ($roomTypes as $room) {

            $booked = (int) ($bookedCounts[$room->id] ?? 0);

            $available = max(0, $room->inventory - $booked);

            $maxGuests = $room->max_adults + $room->max_children;

            if ($available >= $roomsRequired && $maxGuests >= $guests) {

                $availableRooms[] = [
                    'id' => $room->id,
                    'name' => $room->name,
                    'price_per_night' => $room->price_per_night,
                    'currency' => $room->currency,
                    'available_rooms' => $available,
                    'requested_rooms' => $roomsRequired,
                    'night_count' => $nights,
                    'total_amount' =>
                        $room->price_per_night * $nights * $roomsRequired,
                ];
            }
        }

        if (count($availableRooms) > 0) {
            return response()->json([
                'success' => true,
                'message' => 'Rooms are available!',
                'data' => $availableRooms
            ]);
        }

        return response()->json([
            'success' => false,
            'message' => 'Sorry! No rooms available for your selected dates.',
            'data' => []
        ]);
    }
}
