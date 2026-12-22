import HotelLayout from '../../../Layouts/HotelLayout';
import RivoraReservationForm from '../../../Components/ReservationForm';

export default function Reservation({ rooms = [], bookingDetails = {} }) {
  return (
    <HotelLayout title={"Reservation"}>
      <>


<section className={"jarallax text-light relative rounded-1 overflow-hidden  mt-sm-70 mx-2"}>
<div className={"de-gradient-edge-top"}></div>
<img src={"/rivora/images/background/1.webp"} className={"jarallax-img"} alt={""} />
<div className={"container relative z-2"}>
<div className={"row justify-content-center"}>
<div className={"col-lg-6 text-center"}>
<div className={"subtitle id-color wow fadeInUp mb-2"}>Enjoy Your Stay</div>
<div className={"clearfix"}></div>
<h2 className={"fs-60 fs-xs-8vw wow fadeInUp"} data-wow-delay={".4s"}>Reservation</h2>
</div>
</div>
</div>
<div className={"crumb-wrapper"}>
<ul className={"crumb"}>
<li><a href={"/"}>Home</a></li>
<li className={"active"}>Reservation</li>
</ul>
</div>
<div className={"sw-overlay op-8"}></div>
</section>
<section id={"section_form"} className={"relative lines-deco"}>
<div className={"container"}>
<div className={"row"}>
<div className={"col-lg-6 offset-lg-3"}>
<div id={"success_message"} className={"text-center"}>
<h2>Your reservation has been sent successfully.</h2>
<div className={"col-lg-8 offset-lg-2"}>
<p>We will contact you shortly. Refresh this page if you want to make another reservation.</p>
</div>
</div>
<div id={"booking_form_wrap"}>
<RivoraReservationForm
    rooms={rooms}
    bookingDetails={bookingDetails}
/>
<div id={"error_message"} className={"error"}>Sorry, error occured this time sending your message.</div>
</div>
</div>
</div>
</div>
</section>


      </>
    </HotelLayout>
  );
}
