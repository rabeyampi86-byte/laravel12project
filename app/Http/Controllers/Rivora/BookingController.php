<?php

namespace App\Http\Controllers\Rivora;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Room;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class BookingController extends Controller
{
    public function availability(Request $request)
    {
        $data = $request->validate([
            'check_in' => ['required','date','after_or_equal:today'],
            'check_out' => ['required','date','after:check_in'],
            'adults' => ['required','integer','min:1','max:20'],
            'children' => ['nullable','integer','min:0','max:20'],
            'rooms_count' => ['required','integer','min:1','max:10'],
        ]);
        //Find the totoal number of already booked rooms
        //for the selected date range.
        $bookedRooms = Booking::query()->selectRow('room_id, SUM(room_count)
        as total_booked')->whereIn('status', ['pending', 'confirmed'])->where('check_in', '<', 
        $data['check_out'])->where('check_out', '>', $data['check_in'])->groupBy('room_id')->pluck('total_booked',
        'room_id');
        //Get active room types:
        $rooms = Room::query()->where('is_active', 'true')->orderBy('sort_order')->get();
        //Calculate availabality for each room type:
        $availableRooms = $rooms->map(function ($room) use
        ($bookedRooms, $data){
            $alreadyBooked = (int)
            ($bookedRooms[$room->id] ?? 0);
            $availableCount = max(0, $room->inventory-$alreadyBooked);
            return [
                'id' => $room->id,
                'name' => $room->name,
                'slug' =>$room->slug,
                'price_per_night' => $room->price_per_night,
                'currency' => $room->currency,
                'max_adults' =>$room->max_adults,
                'max_children' => $room->max_children,
                'inventory' => $room->inventory,
                'available_rooms' => $availableCount,
            ];
        })->filter(function ($room) use ($data){
            //checked availablity and guest capacity
            return $room['available_rooms'] >= $data['rooms_count']
            && $data['adults'] <= ($room['max_adults']
            * $data['rooms_count']) && (int)($data['children'] ?? 0) <=
            ($room['max_children'] * $data['room_count']);
        })->values();
        return response()->json([
            'success' => true,
            'rooms' => $availableRooms,
            'message' => $availableRooms->isEmpty() 
            ? 'No rooms are available for your selected dates.' : 'Available rooms found.',
        ]);
    }
    public function store(Request $request)
    {
        $data = $request->validate([
            'room_slug' => ['required','string','exists:rooms,slug'],
            'check_in' => ['required','date','after_or_equal:today'],
            'check_out' => ['required','date','after:check_in'],
            'adults' => ['required','integer','min:1','max:20'],
            'children' => ['nullable','integer','min:0','max:20'],
            'rooms_count' => ['required','integer','min:1','max:10'],
            'name' => ['required','string','max:150'],
            'email' => ['required','email','max:190'],
            'phone' => ['required','string','max:40'],
            'message' => ['nullable','string','max:5000'],
        ]);

        $booking = DB::transaction(function () use ($data) {
            $room = Room::where('slug', $data['room_slug'])->lockForUpdate()->firstOrFail();
            if (!$room->is_active) {
                throw ValidationException::withMessages(['room_slug' => 'This room is currently unavailable.']);
            }
            if ($data['adults'] > $room->max_adults || (int)($data['children'] ?? 0) > $room->max_children) {
                throw ValidationException::withMessages(['adults' => 'Guest count exceeds this room type capacity.']);
            }
            $alreadyBooked = Booking::where('room_id', $room->id)
                ->whereIn('status', ['pending','confirmed'])
                ->whereDate('check_in', '<', $data['check_out'])
                ->whereDate('check_out', '>', $data['check_in'])
                ->sum('rooms_count');
            if ($alreadyBooked + $data['rooms_count'] > $room->inventory) {
                throw ValidationException::withMessages(['check_in' => 'Not enough rooms are available for the selected dates. Please choose different dates or fewer rooms.']);
            }
            $nights = (int) now()->parse($data['check_in'])->diffInDays(now()->parse($data['check_out']));
            return Booking::create([
                'booking_reference' => 'RIV-' . Str::upper(Str::random(8)),
                'room_id' => $room->id,
                'check_in' => $data['check_in'], 'check_out' => $data['check_out'],
                'adults' => $data['adults'], 'children' => $data['children'] ?? 0,
                'rooms_count' => $data['rooms_count'], 'guest_name' => $data['name'],
                'email' => $data['email'], 'phone' => $data['phone'], 'message' => $data['message'] ?? null,
                'status' => 'pending', 'night_count' => $nights,
                'total_amount' => $room->price_per_night * $nights * $data['rooms_count'],
                'currency' => $room->currency,
            ]);
        });

        try {
            $to = config('rivora.booking_email');
            if ($to) {
                Mail::raw("New booking request {$booking->booking_reference}\nGuest: {$booking->guest_name}\nEmail: {$booking->email}\nRoom: {$booking->room->name}\nDates: {$booking->check_in} - {$booking->check_out}\nRooms: {$booking->rooms_count}", function ($mail) use ($to, $booking) {
                    $mail->to($to)->subject('New Rivora booking request: ' . $booking->booking_reference);
                    $mail->replyTo($booking->email, $booking->guest_name);
                });
            }
        } catch (\Throwable $e) { Log::warning('Rivora booking notification failed: '.$e->getMessage()); }

        return back()->with('success', 'Your reservation request has been received. Reference: '.$booking->booking_reference);
    }
}
