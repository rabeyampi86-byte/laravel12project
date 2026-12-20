import { useEffect, useState } from 'react';
import { useForm } from '@inertiajs/react';

export default function ReservationForm({ rooms = [] }) {
  const {
    data,
    setData,
    post,
    processing,
    errors,
    wasSuccessful,
    reset,
  } = useForm({
    room_slug: rooms[0]?.slug ?? '',
    check_in: '',
    check_out: '',
    adults: 1,
    children: 0,
    rooms_count: 1,
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [bookingSuccess, setBookingSuccess] = useState('');
  const [availableRooms, setAvailableRooms] = useState([]);
  const [checking, setChecking] = useState(false);
  const [availabilityMessage, setAvailabilityMessage] = useState('');

  useEffect(() => {
    if (!data.check_in || !data.check_out) {
      setAvailableRooms([]);
      setAvailabilityMessage('Please select check-in and check-out dates.');
      return;
    }

    if (data.check_out <= data.check_in) {
      setAvailableRooms([]);
      setAvailabilityMessage('Check-out must be after check-in.');
      return;
    }

    const controller = new AbortController();

    async function checkAvailability() {
      setChecking(true);
      setAvailabilityMessage('');

      try {
        const params = new URLSearchParams({
          check_in: data.check_in,
          check_out: data.check_out,
          adults: String(data.adults),
          children: String(data.children),
          rooms_count: String(data.rooms_count),
        });

        const response = await fetch(
          `/reservation/availability?${params.toString()}`,
          {
            headers: {
              Accept: 'application/json',
            },
            signal: controller.signal,
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || 'Unable to check availability.');
        }

        setAvailableRooms(result.rooms || []);

        setAvailabilityMessage(
          result.message || 'Availability checked.'
        );

        const currentRoomExists = (result.rooms || []).some(
          room => room.slug === data.room_slug
        );

        if (!currentRoomExists) {
          setData('room_slug', result.rooms?.[0]?.slug || '');
        }
      } catch (error) {
        if (error.name !== 'AbortError') {
          setAvailableRooms([]);
          setAvailabilityMessage(error.message || 'Availability check failed.');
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
    data.check_in,
    data.check_out,
    data.adults,
    data.children,
    data.rooms_count,
  ]);

  function submit(e) {
  e.preventDefault();

  setBookingSuccess('');

  post('/reservation', {
    onSuccess: (page) => {
      const message = page.props.flash?.success;

      setBookingSuccess(
        message || 'Your reservation request has been received successfully.'
      );

      reset();
      setAvailableRooms([]);
      setAvailabilityMessage('Please select your dates again.');
    },
  });
}

  return (
    <form id="booking_form" className="form-border" onSubmit={submit}>
      <div className="row g-4 mb-4">

        <div className="col-md-6">
          <h4>Check-in</h4>
          <input
            type="date"
            className="form-control"
            value={data.check_in}
            onChange={e => setData('check_in', e.target.value)}
            required
          />
          {errors.check_in && <small className="text-danger">{errors.check_in}</small>}
        </div>

        <div className="col-md-6">
          <h4>Check-out</h4>
          <input
            type="date"
            className="form-control"
            value={data.check_out}
            onChange={e => setData('check_out', e.target.value)}
            required
          />
          {errors.check_out && <small className="text-danger">{errors.check_out}</small>}
        </div>

        <div className="col-md-4">
          <h4>Adults</h4>
          <input
            type="number"
            min="1"
            max="20"
            className="form-control"
            value={data.adults}
            onChange={e => setData('adults', Number(e.target.value))}
          />
        </div>

        <div className="col-md-4">
          <h4>Children</h4>
          <input
            type="number"
            min="0"
            max="20"
            className="form-control"
            value={data.children}
            onChange={e => setData('children', Number(e.target.value))}
          />
        </div>

        <div className="col-md-4">
          <h4>Rooms</h4>
          <input
            type="number"
            min="1"
            max="10"
            className="form-control"
            value={data.rooms_count}
            onChange={e => setData('rooms_count', Number(e.target.value))}
          />
        </div>
      </div>

      <div className="select-room mb-4">
        <h4>Select Room</h4>

        <select
          className="form-control"
          value={data.room_slug}
          onChange={e => setData('room_slug', e.target.value)}
          disabled={checking || availableRooms.length === 0}
          required
        >
          {availableRooms.length > 0 ? (
            availableRooms.map(room => (
              <option key={room.id} value={room.slug}>
                {room.name} | {room.currency} {room.price_per_night}/night
                {' | Available: '}{room.available_rooms}
              </option>
            ))
          ) : (
            <option value="">No available rooms</option>
          )}
        </select>

        {errors.room_slug && <small className="text-danger">{errors.room_slug}</small>}

        <p className="mt-2">
          {checking ? 'Checking availability...' : availabilityMessage}
        </p>
      </div>

      <div className="row">
        <h4>Enter Your Details</h4>

        <div className="col-md-6">
          <div className="mb-4">
            <input
              className="form-control"
              placeholder="Your Name"
              value={data.name}
              onChange={e => setData('name', e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <input
              type="email"
              className="form-control"
              placeholder="Your Email"
              value={data.email}
              onChange={e => setData('email', e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <input
              className="form-control"
              placeholder="Your Phone"
              value={data.phone}
              onChange={e => setData('phone', e.target.value)}
              required
            />
          </div>
        </div>

        <div className="col-md-6">
          <textarea
            rows="7"
            className="form-control"
            placeholder="Your Message"
            value={data.message}
            onChange={e => setData('message', e.target.value)}
          />
        </div>

        <div className="col-md-12">
          <button
            type="submit"
            className="btn-main"
            disabled={
              processing ||
              checking ||
              availableRooms.length === 0 ||
              !data.room_slug
            }
          >
            {processing ? 'Submitting...' : 'Submit Form'}
          </button>

          {bookingSuccess && (
  <div className="alert alert-success mt-3">
    <strong>Booking Successful!</strong>
    <p className="mb-0">{bookingSuccess}</p>
  </div>
)}
        </div>
      </div>
    </form>
  );
}