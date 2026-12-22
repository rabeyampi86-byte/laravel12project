import HotelLayout from '../../../Layouts/HotelLayout';
import { Link, useForm } from '@inertiajs/react';
import { router } from '@inertiajs/react';
import { useState } from 'react';
import axios from 'axios';

export default function RoomSingle() {
  const [availability, setAvailability] = useState(null);
const [checking, setChecking] = useState(false);
  const {data, setData, post, processing, errors } = useForm({
    checkin: '',
    checkout: '',
    rooms: '1',
    guests: '2',
    room_type: 'standared-room',
  });
  const handleSubmit = async (e) => {
    e.preventDefault();

    setAvailability(null);
    setChecking(true);

    try {
        const response = await axios.post('/check-availability', data);

        setAvailability(response.data);

    } catch (error) {
        if (error.response?.status === 422) {
            setAvailability({
                success: false,
                message: 'Please check your selected dates and booking information.',
                data: [],
            });
        } else {
            setAvailability({
                success: false,
                message: 'Something went wrong. Please try again.',
                data: [],
            });
        }
    } finally {
        setChecking(false);
    }
};
  return (
    <HotelLayout title={"Room Details"}>
      <>


<section className={"jarallax text-light relative rounded-1 overflow-hidden  mt-sm-70 mx-2"}>
<div className={"de-gradient-edge-top"}></div>
<img src={"/rivora/images/background/1.webp"} className={"jarallax-img"} alt={""} />
<div className={"container relative z-2"}>
<div className={"row justify-content-center"}>
<div className={"col-lg-6 text-center"}>
<div className={"subtitle id-color wow fadeInUp mb-2"}>Enjoy Your Stay</div>
<div className={"clearfix"}></div>
<h2 className={"fs-60 fs-xs-8vw wow fadeInUp"} data-wow-delay={".4s"}>Standard Room</h2>
</div>
</div>
</div>
<div className={"crumb-wrapper"}>
<ul className={"crumb"}>
<li><a href={"/"}>Home</a></li>
<li><a href={"/rooms"}>Rooms</a></li>
<li className={"active"}>Standard Room</li>
</ul>
</div>
<div className={"sw-overlay op-8"}></div>
</section>
<section>
<div className={"container"}>
<div className={"row g-4 gx-5"}>
<div className={"col-lg-12"}>
<div className={"p-4 fs-18 rounded-1 bg-color-op-1 d-lg-flex d-sm-block flex-wrap align-items-center justify-content-between gap-4 mb-4 fw-500"}>
<div className={"me-4 d-lg-block py-2 d-sm-inline-block relative lh-1-3 ps-30"}><img src={"/rivora/images/ui/user.webp"} className={"abs w-20px start-0"} alt={""} />2 Guests</div>
<div className={"me-4 d-lg-block py-2 d-sm-inline-block relative lh-1-3 ps-30"}><img src={"/rivora/images/ui/floorplan.webp"} className={"abs w-20px start-0"} alt={""} />35 m²</div>
<div className={"me-4 d-lg-block py-2 d-sm-inline-block relative lh-1-3 ps-30"}><img src={"/rivora/images/ui/bed.webp"} className={"abs w-20px start-0"} alt={""} />Queen Bed</div>
<div className={"me-4 d-lg-block py-2 d-sm-inline-block relative lh-1-3 ps-30"}><img src={"/rivora/images/ui/view.webp"} className={"abs w-20px start-0"} alt={""} />City View</div>
<div className={"d-lg-block d-sm-inline-block"}><h2 className={"fs-40 m-0 lh-1"}>$109 <span className={"fs-20"}>/ night</span></h2></div>
</div>
</div>
<div className={"col-lg-8"}>
<div className={"owl-custom-nav menu-float"} data-target={"#room-carousel"}>
<a className={"btn-next"}></a>
<a className={"btn-prev"}></a>
<div id={"room-carousel"} className={"owl-single-static owl-carousel owl-theme"}>

<div className={"item"}>
<div className={"relative"}>
<div className={"overflow-hidden rounded-1"}>
<img src={"/rivora/images/room-single/1.webp"} className={"w-100"} alt={""} />
</div>
</div>
</div>


<div className={"item"}>
<div className={"relative"}>
<div className={"overflow-hidden rounded-1"}>
<img src={"/rivora/images/room-single/2.webp"} className={"w-100"} alt={""} />
</div>
</div>
</div>


<div className={"item"}>
<div className={"relative"}>
<div className={"overflow-hidden rounded-1"}>
<img src={"/rivora/images/room-single/3.webp"} className={"w-100"} alt={""} />
</div>
</div>
</div>


<div className={"item"}>
<div className={"relative"}>
<div className={"overflow-hidden rounded-1"}>
<img src={"/rivora/images/room-single/4.webp"} className={"w-100"} alt={""} />
</div>
</div>
</div>

</div>
</div>
<div className={"spacer-single"}></div>
<p>
                            Designed for travelers who prioritize essential comfort and value, the Standard Room features modern furnishings and warm ambient lighting. Thoughtfully curated to provide a functional and relaxing stay, the space offers everything you need for a restful night, making it the perfect choice for solo adventurers or business travelers on the go.                        </p>
<h3 className={"mt-4 mb-3"}>Room Amenities</h3>
<div className={"row"}>
<div className={"col-md-6"}>
<ul className={"ul-check"}>
<li>Free Wi-Fi</li>
<li>Smart TV</li>
<li>Minibar</li>
<li>Tea & Coffee Maker</li> <li>Safe Deposit Box</li>
<li>Standard Shower</li>
</ul>
</div>
<div className={"col-md-6"}>
<ul className={"ul-check"}>
<li>Queen Bed</li>
<li>Modern Bathroom</li>
<li>Essential Toiletries</li>
<li>Workspace Desk</li>
<li>Air Conditioning</li>
<li>In-Room Dining</li>
</ul>
</div>
</div>
</div>
<div className={"col-lg-4"} id={"booking"}>
<div className={"p-40 bg-white rounded-1"}>

<form
  name="contactForm"
  id="contact_form"
  onSubmit={handleSubmit}
>
  <div className="row g-4 align-items-end">

    <div className="col-lg-12">
      <div className="fs-18 text-dark fw-500 mb-10">
        Check In
      </div>

      <input
        type="date"
        id="checkin"
        name="checkin"
        className="form-control"
        value={data.checkin}
        onChange={(e) =>
          setData('checkin', e.target.value)
        }
        required
      />

      {errors.checkin && (
        <div className="text-danger">{errors.checkin}</div>
      )}
    </div>

    <div className="col-lg-12">
      <div className="fs-18 text-dark fw-500 mb-10">
        Check Out
      </div>

      <input
        type="date"
        id="checkout"
        name="checkout"
        className="form-control"
        value={data.checkout}
        onChange={(e) =>
          setData('checkout', e.target.value)
        }
        required
      />

      {errors.checkout && (
        <div className="text-danger">{errors.checkout}</div>
      )}
    </div>

    <div className="col-lg-12">
      <div className="fs-18 text-dark fw-500 mb-10">
        Rooms
      </div>

      <select
        name="rooms"
        id="rooms"
        className="form-control"
        value={data.rooms}
        onChange={(e) =>
          setData('rooms', e.target.value)
        }
      >
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((room) => (
          <option key={room} value={room}>
            {room}
          </option>
        ))}
      </select>
    </div>

    <div className="col-lg-12">
      <div className="fs-18 text-dark fw-500 mb-10">
        Guests
      </div>

      <select
        name="guests"
        id="guests"
        className="form-control"
        value={data.guests}
        onChange={(e) =>
          setData('guests', e.target.value)
        }
      >
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((guest) => (
          <option key={guest} value={guest}>
            {guest}
          </option>
        ))}
      </select>
    </div>

    <div className="col-lg-12">
    <button
        type="submit"
        className="btn-main w-100"
        disabled={checking}
    >
        {checking ? 'Checking Availability...' : 'Check Availability'}
    </button>
</div>

  </div>
</form>
{availability && (
    <div className="mt-4">

        <div className={`alert ${
            availability.success
                ? 'alert-success'
                : 'alert-danger'
        }`}>
            <strong>
                {availability.success
                    ? 'Rooms Available!'
                    : 'Rooms Unavailable!'}
            </strong>

            <p className="mb-0 mt-2">
                {availability.message}
            </p>
        </div>

        {availability.success && availability.data?.map((room) => (
            <div
                key={room.id}
                className="border rounded-1 p-3 mb-3"
            >
                <h4>{room.name}</h4>

                <p>
                    Available Rooms: {room.available_rooms}
                </p>

                <p>
                    Requested Rooms: {room.requested_rooms}
                </p>

                <p>
                    Price per Night: {room.currency} {room.price_per_night}
                </p>

                <p>
                    Total Nights: {room.night_count}
                </p>

                <h5>
                    Total Amount: {room.currency} {room.total_amount}
                </h5>

                <Link
                href={route('rivora.reservation')}
                className="btn-main"
>
    Book This Room
</Link>
            </div>
        ))}

    </div>
)}


<div className={"mt-4"}>
<small>Risk-free booking: Free cancellation available.</small>
</div>
</div>
</div>
</div>
<div className={"spacer-single"}></div>
<div className={"mt-5"}>
<h2 className={"mb-4 fs-40"}>Other Rooms</h2>
<div className={"row g-4"}>
<div className={"col-md-4"}>
<a href={"/room/standard-room"} className={"d-block h-100 hover relative"}>
<div className={"rounded-1 overflow-hidden"}>
<h3 className={"abs bg-color rounded-3 text-white fs-20 lh-1 p-2 px-3 m-4 top-0 start-0 z-3"}>Best Selling</h3>
<img src={"/rivora/images/rooms/2.webp"} className={"w-100 hover-scale-1-2"} alt={""} />
</div>
<div className={"pt-4"}>
<div className={"d-flex mb-2 fs-15 justify-content-between"}>
<div className={"d-flex"}>
<div className={"d-flex align-items-center me-3"}>
<img src={"/rivora/images/ui/user.webp"} className={"w-15px me-2"} alt={""} />2 guests
                                            </div>
<div className={"d-flex align-items-center"}>
<img src={"/rivora/images/ui/floorplan.webp"} className={"w-15px me-2"} alt={""} />28 ft
                                            </div>
</div>
<div className={"d-flex"}>
<div className={"fs-20 fw-bold"}>$129</div><span>/night</span>
</div>
</div>
<div className={"relative"}>
<h3 className={"mb-2"}>Superior Room</h3>
</div>
</div>
</a>
</div>
<div className={"col-md-4"}>
<a href={"/room/standard-room"} className={"d-block h-100 hover relative"}>
<div className={"rounded-1 overflow-hidden"}>
<img src={"/rivora/images/rooms/3.webp"} className={"w-100 hover-scale-1-2"} alt={""} />
</div>
<div className={"pt-4"}>
<div className={"d-flex mb-2 fs-15 justify-content-between"}>
<div className={"d-flex"}>
<div className={"d-flex align-items-center me-3"}>
<img src={"/rivora/images/ui/user.webp"} className={"w-15px me-2"} alt={""} />2 guests
                                            </div>
<div className={"d-flex align-items-center"}>
<img src={"/rivora/images/ui/floorplan.webp"} className={"w-15px me-2"} alt={""} />28 ft
                                            </div>
</div>
<div className={"d-flex"}>
<div className={"fs-20 fw-bold"}>$149</div><span>/night</span>
</div>
</div>
<div className={"relative"}>
<h3 className={"mb-2"}>Executive Room</h3>
</div>
</div>
</a>
</div>
<div className={"col-md-4"}>
<a href={"/room/standard-room"} className={"d-block h-100 hover relative"}>
<div className={"rounded-1 overflow-hidden"}>
<img src={"/rivora/images/rooms/4.webp"} className={"w-100 hover-scale-1-2"} alt={""} />
</div>
<div className={"pt-4"}>
<div className={"d-flex mb-2 fs-15 justify-content-between"}>
<div className={"d-flex"}>
<div className={"d-flex align-items-center me-3"}>
<img src={"/rivora/images/ui/user.webp"} className={"w-15px me-2"} alt={""} />2 guests
                                            </div>
<div className={"d-flex align-items-center"}>
<img src={"/rivora/images/ui/floorplan.webp"} className={"w-15px me-2"} alt={""} />28 ft
                                            </div>
</div>
<div className={"d-flex"}>
<div className={"fs-20 fw-bold"}>$179</div><span>/night</span>
</div>
</div>
<div className={"relative"}>
<h3 className={"mb-2"}>Premium Suite</h3>
</div>
</div>
</a>
</div>
</div>
</div>
</div>
</section>


      </>
    </HotelLayout>
  );
}
