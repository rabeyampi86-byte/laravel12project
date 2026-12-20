import HotelLayout from '../../../Layouts/HotelLayout';
import RivoraContactForm from '../../../Components/ContactForm';

export default function Contact() {
  return (
    <HotelLayout title={"Contact Us"}>
      <>


<section className={"jarallax text-light relative rounded-1 overflow-hidden  mt-sm-70 mx-2"}>
<div className={"de-gradient-edge-top"}></div>
<img src={"/rivora/images/background/1.webp"} className={"jarallax-img"} alt={""} />
<div className={"container relative z-2"}>
<div className={"row justify-content-center"}>
<div className={"col-lg-6 text-center"}>
<div className={"subtitle id-color wow fadeInUp mb-2"}>Enjoy Your Stay</div>
<div className={"clearfix"}></div>
<h2 className={"fs-60 fs-xs-8vw wow fadeInUp"} data-wow-delay={".4s"}>Contact</h2>
</div>
</div>
</div>
<div className={"crumb-wrapper"}>
<ul className={"crumb"}>
<li><a href={"/"}>Home</a></li>
<li className={"active"}>Contact</li>
</ul>
</div>
<div className={"sw-overlay op-8"}></div>
</section>
<section className={"relative"}>
<div className={"container"}>
<div className={"row align-items-center justify-content-center"}>
<div className={"col-lg-6"}>
<div className={"subtitle"}>Write a Message</div>
<h2 className={"wow fadeInUp"}>Get In Touch</h2>
<p className={"col-lg-8"}>Have a question, suggestion, or just want to say hi? We’re here and happy to hear from you!</p>
<div className={"spacer-single"}></div>
<div className={"row g-4"}>
<div className={"col-md-6"}>
<i className={"abs fs-28 p-3 bg-color text-light rounded-1 icofont-location-pin"}></i>
<div className={"ms-80px"}>
<h3 className={"fs-20 mb-0"}>Address</h3>
                                742 Evergreen Terrace
                            </div>
</div>
<div className={"col-md-6"}>
<i className={"abs fs-28 p-3 bg-color text-light rounded-1 icofont-envelope"}></i>
<div className={"ms-80px"}>
<h3 className={"fs-20 mb-0"}>Email</h3>
                                contact@rivora.com
                            </div>
</div>
<div className={"col-md-6"}>
<i className={"abs fs-28 p-3 bg-color text-light rounded-1 icofont-phone"}></i>
<div className={"ms-80px"}>
<h3 className={"fs-20 mb-0"}>Phone</h3>
                                (123) 202-9296
                            </div>
</div>
<div className={"col-md-6"}>
<i className={"abs fs-28 p-3 bg-color text-light rounded-1 icofont-phone"}></i>
<div className={"ms-80px"}>
<h3 className={"fs-20 mb-0"}>Instagram</h3>
                                rivora_hotel_theme
                            </div>
</div>
</div>
</div>
<div className={"col-lg-6"}>
<div className={"bg-color-op-1 rounded-1 p-40 relative"}>
<rivoracontactform></rivoracontactform>
</div>
</div>
</div>
</div>
</section>


      </>
    </HotelLayout>
  );
}
