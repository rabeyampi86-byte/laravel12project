
import { useEffect, useState } from 'react';
import { useForm } from '@inertiajs/react';

export default function ReservationForm({
    rooms = [],
    bookingDetails = {}
}) {
    const initialRoomSlug =
        bookingDetails.room_slug || rooms[0]?.slug || '';

    const {
        data,
        setData,
        post,
        processing,
        errors,
        reset,
    } = useForm({
        room_slug: initialRoomSlug,
        check_in: bookingDetails.checkin || '',
        check_out: bookingDetails.checkout || '',
        adults: Number(bookingDetails.guests || 1),
        children: 0,
        rooms_count: Number(bookingDetails.rooms || 1),
        name: '',
        email: '',
        phone: '',
        message: '',
    });

    const [bookingSuccess, setBookingSuccess] = useState('');
    const [availableRooms, setAvailableRooms] = useState([]);
    const [checking, setChecking] = useState(false);
    const [availabilityMessage, setAvailabilityMessage] = useState('');

    // Check availability whenever booking details change.
    useEffect(() => {
        if (
            !data.check_in ||
            !data.check_out ||
            !data.room_slug
        ) {
            setAvailableRooms([]);
            setChecking(false);
            setAvailabilityMessage(
                'Please select your room and booking dates.'
            );
            return;
        }

        if (data.check_out <= data.check_in) {
            setAvailableRooms([]);
            setChecking(false);
            setAvailabilityMessage(
                'Check-out must be after check-in.'
            );
            return;
        }

        const controller = new AbortController();

        async function checkAvailability() {
            setChecking(true);
            setAvailableRooms([]);
            setAvailabilityMessage('Checking room availability...');

            try {
                const token = document
                    .querySelector('meta[name="csrf-token"]')
                    ?.getAttribute('content');

                const response = await fetch('/check-availability', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'X-Requested-With': 'XMLHttpRequest',
                        'X-CSRF-TOKEN': token || '',
                    },
                    body: JSON.stringify({
                        room_slug: data.room_slug,
                        check_in: data.check_in,
                        check_out: data.check_out,
                        adults: data.adults,
                        children: data.children,
                        rooms_count: data.rooms_count,
                    }),
                    signal: controller.signal,
                });

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(
                        result.message || 'Unable to check availability.'
                    );
                }

                setAvailableRooms(result.data || []);

                setAvailabilityMessage(
                    result.message || 'Availability checked.'
                );

            } catch (error) {
                if (error.name !== 'AbortError') {
                    setAvailableRooms([]);
                    setAvailabilityMessage(
                        error.message || 'Availability check failed.'
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setChecking(false);
                }
            }
        }

        const timer = setTimeout(checkAvailability, 400);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };

    }, [
        data.room_slug,
        data.check_in,
        data.check_out,
        data.adults,
        data.children,
        data.rooms_count,
    ]);

    // Submit reservation.
    function submit(e) {
        e.preventDefault();

        setBookingSuccess('');

        post('/reservation', {
            preserveScroll: true,

            onSuccess: (page) => {
                const message = page.props.flash?.success;

                setBookingSuccess(
                    message ||
                    'Your reservation request has been received successfully.'
                );

                reset(
                    'name',
                    'email',
                    'phone',
                    'message'
                );
            },
        });
    }

    const selectedRoom = availableRooms.find(
        room => room.slug === data.room_slug
    );

    return (
        <form
            id="booking_form"
            className="form-border"
            onSubmit={submit}
        >
            <div className="row g-4 mb-4">

                {/* Check-in */}
                <div className="col-md-6">
                    <h4>Check-in</h4>

                    <input
                        type="date"
                        className="form-control"
                        min={new Date().toISOString().split('T')[0]}
                        value={data.check_in}
                        onChange={e =>
                            setData('check_in', e.target.value)
                        }
                        required
                    />

                    {errors.check_in && (
                        <small className="text-danger">
                            {errors.check_in}
                        </small>
                    )}
                </div>

                {/* Check-out */}
                <div className="col-md-6">
                    <h4>Check-out</h4>

                    <input
                        type="date"
                        className="form-control"
                        min={data.check_in || new Date().toISOString().split('T')[0]}
                        value={data.check_out}
                        onChange={e =>
                            setData('check_out', e.target.value)
                        }
                        required
                    />

                    {errors.check_out && (
                        <small className="text-danger">
                            {errors.check_out}
                        </small>
                    )}
                </div>

                {/* Adults */}
                <div className="col-md-4">
                    <h4>Adults</h4>

                    <input
                        type="number"
                        min="1"
                        max="20"
                        className="form-control"
                        value={data.adults}
                        onChange={e =>
                            setData('adults', Number(e.target.value))
                        }
                        required
                    />

                    {errors.adults && (
                        <small className="text-danger">
                            {errors.adults}
                        </small>
                    )}
                </div>

                {/* Children */}
                <div className="col-md-4">
                    <h4>Children</h4>

                    <input
                        type="number"
                        min="0"
                        max="20"
                        className="form-control"
                        value={data.children}
                        onChange={e =>
                            setData('children', Number(e.target.value))
                        }
                    />

                    {errors.children && (
                        <small className="text-danger">
                            {errors.children}
                        </small>
                    )}
                </div>

                {/* Rooms */}
                <div className="col-md-4">
                    <h4>Rooms</h4>

                    <input
                        type="number"
                        min="1"
                        max="10"
                        className="form-control"
                        value={data.rooms_count}
                        onChange={e =>
                            setData('rooms_count', Number(e.target.value))
                        }
                        required
                    />

                    {errors.rooms_count && (
                        <small className="text-danger">
                            {errors.rooms_count}
                        </small>
                    )}
                </div>
            </div>

            {/* Room selection */}
            <div className="select-room mb-4">
                <h4>Select Room</h4>

                <select
                    className="form-control"
                    value={data.room_slug}
                    onChange={e => {
                        setData('room_slug', e.target.value);
                    }}
                    disabled={checking}
                    required
                >
                    <option value="">Select Room</option>

                    {rooms.map(room => (
                        <option
                            key={room.id}
                            value={room.slug}
                        >
                            {room.name} | {room.currency} {room.price_per_night}/night
                        </option>
                    ))}
                </select>

                {errors.room_slug && (
                    <small className="text-danger">
                        {errors.room_slug}
                    </small>
                )}

                <p className="mt-2">
                    {checking
                        ? 'Checking availability...'
                        : availabilityMessage}
                </p>

                {/* Availability result */}
                {selectedRoom && (
                    <div className="alert alert-success mt-3">
                        <h5>Room Available!</h5>

                        <p>
                            Room: {selectedRoom.name}
                        </p>

                        <p>
                            Available Rooms: {selectedRoom.available_rooms}
                        </p>

                        <p>
                            Price per Night: {selectedRoom.currency}{' '}
                            {selectedRoom.price_per_night}
                        </p>

                        <p>
                            Total Nights: {selectedRoom.night_count}
                        </p>

                        <h5>
                            Total Amount: {selectedRoom.currency}{' '}
                            {selectedRoom.total_amount}
                        </h5>
                    </div>
                )}

                {!checking &&
                    data.check_in &&
                    data.check_out &&
                    data.room_slug &&
                    availableRooms.length === 0 && (
                        <div className="alert alert-danger mt-3">
                            {availabilityMessage}
                        </div>
                    )}
            </div>

            {/* Customer details */}
            <div className="row">
                <h4>Enter Your Details</h4>

                <div className="col-md-6">
                    <div className="mb-4">
                        <input
                            className="form-control"
                            placeholder="Your Name"
                            value={data.name}
                            onChange={e =>
                                setData('name', e.target.value)
                            }
                            required
                        />

                        {errors.name && (
                            <small className="text-danger">
                                {errors.name}
                            </small>
                        )}
                    </div>

                    <div className="mb-4">
                        <input
                            type="email"
                            className="form-control"
                            placeholder="Your Email"
                            value={data.email}
                            onChange={e =>
                                setData('email', e.target.value)
                            }
                            required
                        />

                        {errors.email && (
                            <small className="text-danger">
                                {errors.email}
                            </small>
                        )}
                    </div>

                    <div className="mb-4">
                        <input
                            className="form-control"
                            placeholder="Your Phone"
                            value={data.phone}
                            onChange={e =>
                                setData('phone', e.target.value)
                            }
                            required
                        />

                        {errors.phone && (
                            <small className="text-danger">
                                {errors.phone}
                            </small>
                        )}
                    </div>
                </div>

                <div className="col-md-6">
                    <textarea
                        rows="7"
                        className="form-control"
                        placeholder="Your Message"
                        value={data.message}
                        onChange={e =>
                            setData('message', e.target.value)
                        }
                    />

                    {errors.message && (
                        <small className="text-danger">
                            {errors.message}
                        </small>
                    )}
                </div>

                {/* Submit */}
                <div className="col-md-12">
                    <button
                        type="submit"
                        className="btn-main"
                        disabled={
                            processing ||
                            checking ||
                            !selectedRoom ||
                            availableRooms.length === 0
                        }
                    >
                        {processing
                            ? 'Submitting...'
                            : 'Submit Reservation'}
                    </button>

                    {bookingSuccess && (
                        <div className="alert alert-success mt-3">
                            <strong>Booking Successful!</strong>

                            <p className="mb-0">
                                {bookingSuccess}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </form>
    );
}
