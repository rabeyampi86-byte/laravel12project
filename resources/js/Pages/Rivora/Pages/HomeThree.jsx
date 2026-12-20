import HotelLayout from '../../../Layouts/HotelLayout';
import RivoraRoomGrid from '../../../Components/RoomGrid';

export default function HomeThree({ rooms = [] } = {}) {
  return (
    <HotelLayout title={"Rivora Home"}>
      <>

<section className={"bg-color-op-1 no-top no-bottom relative rounded-1 overflow-hidden  mt-sm-50 mx-2"}>
<div className={"container-fluid position-relative half-fluid"}>
<div className={"container"}>
<div className={"row g-4 gx-5"}>

<div className={"col-lg-6 position-lg-absolute right-half h-100"}>
<div className={"de-gradient-edge-top dark"}></div>
<div className={"image"} data-bgimage={"url(/rivora/images/misc/s6.webp) center"}></div>
<div className={"abs bg-color text-white p-3 py-3 bottom-0 start-0 w-120px text-center m-5 z-2 rounded-1 wow fadeIn"} data-wow-delay={".5s"}>
<h2 className={"fs-72 mb-1"}>25</h2>
<div className={"fw-500 text-uppercase lh-1-5 fs-12"}>
                            Year of Experience
                        </div>
</div>
</div>

<div className={"col-lg-6 relative"}>
<div className={"me-lg-3"}>
<div className={"spacer-double"}></div>
<div className={"spacer-single sm-hide"}></div>
<div className={"subtitle s2 mb-3 wow fadeInUp"} data-wow-delay={".0s"}>Welcome to Rivora</div>
<h1 className={"fs-96 lh-1 fs-xs-10vw wow fadeInUp"}>Ultimate Harmony of Luxury</h1>
<p className={"wow fadeInUp"} data-wow-delay={".4s"}>Transform your outdoor space with our expert garden services! From design to maintenance, we create beautiful, thriving gardens tailored to your vision. Let us bring your dream garden to life—professional, reliable, and passionate about nature.</p>
<a className={"btn-main fx-slide wow fadeInUp"} data-wow-delay={".8s"} href={"/rooms"}><span>Explore Rooms</span></a>
<div className={"spacer-double"}></div>
<div className={"spacer-single sm-hide"}></div>
</div>
</div>
</div>
</div>
</div>
</section>
<RivoraRoomGrid rooms={rooms} />
<section className={"text-light jarallax mx-2 rounded-1 overflow-hidden"}>
<img alt={""} className={"jarallax-img"} src={"/rivora/images/background/1.webp"} />
<div className={"sw-overlay op-6"}></div>
<div className={"container relative z-2"}>
<div className={"row g-4 gx-5 align-items-center"}>
<div className={"col-lg-5 text-center"}>
<h2 className={"fs-96 mb-0"}>4.9</h2>
<span className={"d-stars id-color d-block wow fadeInUp"}>
<i className={"icofont-star"}></i>
<i className={"icofont-star"}></i>
<i className={"icofont-star"}></i>
<i className={"icofont-star"}></i>
<i className={"icofont-star"}></i>
</span>
                        (300+ Reviews)
                    </div>
<div className={"col-lg-7"}>
<div className={"owl-single-dots owl-carousel owl-theme"}>
<div className={"item"}>
<span className={"d-stars id-color d-block mb-3"}>
<i className={"icofont-star"}></i><i className={"icofont-star"}></i><i className={"icofont-star"}></i><i className={"icofont-star"}></i><i className={"icofont-star"}></i>
</span>
<h3 className={"mb-4 wow fadeInUp fs-40"}>A truly outstanding stay — warm service, beautiful rooms, and an atmosphere that feels unforgettable.</h3>
<span className={"wow fadeInUp"}>Anna L., Paris</span>
</div>
<div className={"item"}>
<span className={"d-stars id-color d-block mb-3"}>
<i className={"icofont-star"}></i><i className={"icofont-star"}></i><i className={"icofont-star"}></i><i className={"icofont-star"}></i><i className={"icofont-star"}></i>
</span>
<h3 className={"mb-4 wow fadeInUp fs-40"}>Everything exceeded expectations — from the amenities to the staff, truly a memorable hotel experience.</h3>
<span className={"wow fadeInUp"}>Michael H., Toronto</span>
</div>
<div className={"item"}>
<span className={"d-stars id-color d-block mb-3"}>
<i className={"icofont-star"}></i><i className={"icofont-star"}></i><i className={"icofont-star"}></i><i className={"icofont-star"}></i><i className={"icofont-star"}></i>
</span>
<h3 className={"mb-4 wow fadeInUp fs-40"}>Impeccable attention to detail. Every moment felt personal and thoughtfully crafted during our stay.</h3>
<span className={"wow fadeInUp"}>Nadia R., Dubai</span>
</div>
<div className={"item"}>
<span className={"d-stars id-color d-block mb-3"}>
<i className={"icofont-star"}></i><i className={"icofont-star"}></i><i className={"icofont-star"}></i><i className={"icofont-star"}></i><i className={"icofont-star"}></i>
</span>
<h3 className={"mb-4 wow fadeInUp fs-40"}>From check-in to check-out, the experience was effortless and luxurious. Highly recommended.</h3>
<span className={"wow fadeInUp"}>Tom S., Los Angeles</span>
</div>
<div className={"item"}>
<span className={"d-stars id-color d-block mb-3"}>
<i className={"icofont-star"}></i><i className={"icofont-star"}></i><i className={"icofont-star"}></i><i className={"icofont-star"}></i><i className={"icofont-star"}></i>
</span>
<h3 className={"mb-4 wow fadeInUp fs-40"}>Beautiful interiors, friendly staff, and great location. We loved every moment of our vacation.</h3>
<span className={"wow fadeInUp"}>Elise K., Amsterdam</span>
</div>
<div className={"item"}>
<span className={"d-stars id-color d-block mb-3"}>
<i className={"icofont-star"}></i><i className={"icofont-star"}></i><i className={"icofont-star"}></i><i className={"icofont-star"}></i><i className={"icofont-star"}></i>
</span>
<h3 className={"mb-4 wow fadeInUp fs-40"}>Exceptional hospitality and comfort. The perfect choice for a relaxing and refreshing getaway.</h3>
<span className={"wow fadeInUp"}>David M., Singapore</span>
</div>
</div>
</div>
</div>
</div>
</section>
<section>
<div className={"container"}>
<div className={"row g-4 mb-4 justify-content-center"}>
<div className={"col-lg-6 text-center"}>
<div className={"subtitle id-color wow fadeInUp"} data-wow-delay={".0s"}>Welcome to Rivora</div>
<h2 className={"wow fadeInUp"} data-wow-delay={".2s"}>Hotel Facilities</h2>
<p className={"cwow fadeInUp"} data-wow-delay={".4s"}>
                            From premium rooms to full-service amenities, our team ensures a comfortable and memorable stay from check-in to check-out.
                        </p>
</div>
</div>
<div className={"row g-4"}>
<div className={"col-md-6"}>
<div className={"h-100 rounded-1 mh-300 wow fadeInUp"} data-bgimage={"url(/rivora/images/misc/s1.webp) center"}></div>
</div>
<div className={"col-md-6"}>
<div className={"row g-4"}>

<div className={"col-md-6 wow fadeInUp"} data-wow-delay={".0s"}>
<div className={"p-30 bg-white rounded-1 h-100"}>
<small className={"text-uppercase border-bottom d-block"}>TOTAL ROOMS</small>
<div className={"sm-hide spacer-double"}></div>
<div className={"spacer-double"}></div>
<h2 className={"mb-0"}>
<span className={"timer"} data-speed={"3000"} data-to={"180"}>0</span>
<span className={"id-color"}>+</span>
</h2>
                                    luxury rooms & suites
                                </div>
</div>

<div className={"col-md-6 wow fadeInUp"} data-wow-delay={".2s"}>
<div className={"p-30 bg-white rounded-1 h-100"}>
<small className={"text-uppercase border-bottom d-block"}>YEARLY VISITORS</small>
<div className={"sm-hide spacer-double"}></div>
<div className={"spacer-double"}></div>
<h2 className={"mb-0"}>
<span className={"timer"} data-speed={"3000"} data-to={"8500"}>0</span>
<span className={"id-color"}>+</span>
</h2>
                                    happy guests
                                </div>
</div>

<div className={"col-md-6 wow fadeInUp"} data-wow-delay={".4s"}>
<div className={"p-30 bg-white rounded-1 h-100"}>
<small className={"text-uppercase border-bottom d-block"}>SIGNATURE MENU</small>
<div className={"sm-hide spacer-double"}></div>
<div className={"spacer-double"}></div>
<h2 className={"mb-0"}>
<span className={"timer"} data-speed={"3000"} data-to={"65"}>0</span>
<span className={"id-color"}>+</span>
</h2>
                                    curated dishes & beverages
                                </div>
</div>

<div className={"col-md-6 wow fadeInUp sm-hide d-md-block d-xs-none"} data-wow-delay={".6s"}>
<div className={"p-30 bg-dark-2 rounded-1 h-100"} data-bgimage={"url(/rivora/images/misc/s2.webp) center"}>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
<div className={"container"}>
<div className={"row g-4 mb-2 justify-content-center"}>
<div className={"col-lg-6 text-center"}>
<div className={"subtitle id-color wow fadeInUp"}>Exclusive Deals</div>
<h2 className={"wow fadeInUp"} data-wow-delay={".2s"}>Latest Hotel Offers</h2>
</div>
</div>
<div className={"row g-4"}>
<div className={"col-lg-4 wow fadeInUp"} data-wow-delay={".2s"}>
<div className={"overflow-hidden rounded-1"}>
<div className={"hover relative"}>
<h3 className={"abs bg-color rounded-3 text-white fs-20 lh-1 p-2 px-3 m-4 top-0 start-0 z-3"}>20% OFF</h3>
<img alt={""} className={"w-100 hover-scale-1-1"} src={"/rivora/images/offers/1.webp"} />
<a className={"d-block abs w-100 h-100 top-0 start-0"} href={"/offers/sample-offer"}></a>
</div>
<div className={"p-40 bg-dark-2 text-light relative"}>
<a className={"text-white"} href={"/offers"}>
<h3>Romantic Stay</h3>
<p>20% Off Weekend Packages</p>
</a>
</div>
</div>
</div>
<div className={"col-lg-4 wow fadeInUp"} data-wow-delay={".4s"}>
<div className={"overflow-hidden rounded-1"}>
<div className={"p-40 bg-dark-2 text-light relative"}>
<a className={"text-white"} href={"/offers"}>
<h3>Early Bird Deal</h3>
<p>Save Up to 30% on Rooms</p>
</a>
</div>
<div className={"hover relative"}>
<h3 className={"abs bg-color rounded-3 text-white fs-20 lh-1 p-2 px-3 m-4 bottom-0 start-0 z-3"}>30% OFF</h3>
<img alt={""} className={"w-100 hover-scale-1-1"} src={"/rivora/images/offers/2.webp"} />
<a className={"d-block abs w-100 h-100 top-0 start-0"} href={"/offers/sample-offer"}></a>
</div>
</div>
</div>
<div className={"col-lg-4 wow fadeInUp"} data-wow-delay={".6s"}>
<div className={"overflow-hidden rounded-1"}>
<div className={"hover relative"}>
<img alt={""} className={"w-100 hover-scale-1-1"} src={"/rivora/images/offers/3.webp"} />
<a className={"d-block abs w-100 h-100 top-0 start-0"} href={"/offers/sample-offer"}></a>
</div>
<div className={"p-40 bg-dark-2 text-light relative"}>
<a className={"text-white"} href={"/offers"}>
<h3>Family Getaway</h3>
<p>Kids Stay & Eat Free</p>
</a>
</div>
</div>
</div>
</div>
</div>
<section>
<div className={"container"}>
<div className={"row g-4 justify-content-center"}>
<div className={"col-lg-6"}>
<div className={"subtitle id-color"}>FAQ</div>
<h2 className={"split"}>
                            Everything You Need to Know About Staying With Us
                        </h2>
</div>
<div className={"col-lg-6"}>
<div className={"accordion title-boxed wow fadeInUp"}>
<div className={"accordion-section"}>
<div className={"accordion-section-title"} data-tab={"#accordion-b1"}>
                                    What time is check-in and check-out?
                                </div>
<div className={"accordion-section-content"} id={"accordion-b1"}>
<p className={"mb-0"}>
                                        Check-in starts at 2:00 PM and check-out is at 12:00 PM. Early check-in and late check-out are available upon request and subject to availability.
                                    </p>
</div>
<div className={"accordion-section-title"} data-tab={"#accordion-b2"}>
                                    Do you offer airport pick-up or shuttle service?
                                </div>
<div className={"accordion-section-content"} id={"accordion-b2"}>
<p className={"mb-0"}>
                                        Yes, we provide airport transfers and private shuttle services. Please contact us in advance to arrange transportation.
                                    </p>
</div>
<div className={"accordion-section-title"} data-tab={"#accordion-b3"}>
                                    Are pets allowed in the hotel?
                                </div>
<div className={"accordion-section-content"} id={"accordion-b3"}>
<p className={"mb-0"}>
                                        We welcome small pets in designated pet-friendly rooms. Additional cleaning fees may apply.
                                    </p>
</div>
<div className={"accordion-section-title"} data-tab={"#accordion-b4"}>
                                    Do you have free Wi-Fi?
                                </div>
<div className={"accordion-section-content"} id={"accordion-b4"}>
<p className={"mb-0"}>
                                        Yes, complimentary high-speed Wi-Fi is available throughout the hotel, including rooms and public areas.
                                    </p>
</div>
<div className={"accordion-section-title"} data-tab={"#accordion-b5"}>
                                    What facilities are available for guests?
                                </div>
<div className={"accordion-section-content"} id={"accordion-b5"}>
<p className={"mb-0"}>
                                        Guests can enjoy our swimming pool, fitness center, spa, restaurant, lounge bar, and business center. Facility access varies by room type.
                                    </p>
</div>
<div className={"accordion-section-title"} data-tab={"#accordion-b6"}>
                                    Do you offer breakfast?
                                </div>
<div className={"accordion-section-content"} id={"accordion-b6"}>
<p className={"mb-0"}>
                                        Yes, we offer daily breakfast with continental and international options. Breakfast is included for certain room packages.
                                    </p>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
<section aria-label={"section"} className={"p-0 mx-2"}>
<div className={"container-fluid"}>
<div className={"row"}>
<div className={"col-lg-12"}>
<a className={"d-block hover popup-youtube overflow-hidden rounded-1"} href={"https://www.youtube.com/watch?v=C6rf51uHWJg"}>
<div className={"relative overflow-hidden"}>
<div className={"absolute start-0 w-100 abs-middle fs-36 text-white text-center z-2"}>
<div className={"player bg-color no-border circle wow scaleIn"}><span></span></div>
</div>
<div className={"absolute w-100 h-100 top-0 bg-dark hover-op-05"}></div>
<img alt={""} className={"w-100 hover-scale-1-1"} src={"/rivora/images/background/2.webp"} />
</div>
</a>
</div>
</div>
</div>
</section>
<section>
<div className={"container"}>
<div className={"row g-4 mb-2 justify-content-center"}>
<div className={"col-lg-6 text-center"}>
<div className={"subtitle id-color wow fadeInUp"}>Our Blog</div>
<h2 className={"wow fadeInUp"} data-wow-delay={".2s"}>News & Articles</h2>
</div>
</div>
<div className={"row g-4"}>
<div className={"col-xl-3 col-lg-6"}>
<div className={"overflow-hidden"}>
<div className={"hover relative"}>
<div className={"abs z-2 bg-blur text-white p-3 pb-2 m-4 text-center fw-600 rounded-3"}>
<div className={"fs-36 fw-bold lh-1"}>20</div>
<span>Jun</span>
</div>
<div className={"rounded-1 overflow-hidden"}>
<img alt={""} className={"w-100 hover-scale-1-1"} src={"/rivora/images/blog/1.jpg"} />
</div>
<a className={"d-block abs w-100 h-100 top-0 start-0"} href={"/blog/sample-article"}></a>
</div>
<div className={"pt-4 relative"}>
<a href={"/blog/sample-article"}>
<h3>Top Hotel Amenities That Guests Love in 2025 Trends</h3>
</a>
<p>From smart-room technology to wellness features that elevate guest comfort and overall satisfaction.</p>
</div>
</div>
</div>
<div className={"col-xl-3 col-lg-6"}>
<div className={"overflow-hidden"}>
<div className={"hover relative"}>
<div className={"abs z-2 bg-blur text-white p-3 pb-2 m-4 text-center fw-600 rounded-3"}>
<div className={"fs-36 fw-bold lh-1"}>19</div>
<span>Jun</span>
</div>
<div className={"rounded-1 overflow-hidden"}>
<img alt={""} className={"w-100 hover-scale-1-1"} src={"/rivora/images/blog/2.jpg"} />
</div>
<a className={"d-block abs w-100 h-100 top-0 start-0"} href={"/blog/sample-article"}></a>
</div>
<div className={"pt-4 relative"}>
<a href={"/blog/sample-article"}>
<h3>How to Choose the Perfect Room for Your Stay</h3>
</a>
<p>Learn how to choose the ideal hotel room based on comfort, layout, and travel needs for a better stay.</p>
</div>
</div>
</div>
<div className={"col-xl-3 col-lg-6"}>
<div className={"overflow-hidden"}>
<div className={"hover relative"}>
<div className={"abs z-2 bg-blur text-white p-3 pb-2 m-4 text-center fw-600 rounded-3"}>
<div className={"fs-36 fw-bold lh-1"}>18</div>
<span>Jun</span>
</div>
<div className={"rounded-1 overflow-hidden"}>
<img alt={""} className={"w-100 hover-scale-1-1"} src={"/rivora/images/blog/3.jpg"} />
</div>
<a className={"d-block abs w-100 h-100 top-0 start-0"} href={"/blog/sample-article"}></a>
</div>
<div className={"pt-4 relative"}>
<a href={"/blog/sample-article"}>
<h3>The Art of Hospitality: Behind Our Signature Services</h3>
</a>
<p>Discover the thoughtful services and attention to detail that define exceptional hospitality experiences.</p>
</div>
</div>
</div>
<div className={"col-xl-3 col-lg-6"}>
<div className={"overflow-hidden"}>
<div className={"hover relative"}>
<div className={"abs z-2 bg-blur text-white p-3 pb-2 m-4 text-center fw-600 rounded-3"}>
<div className={"fs-36 fw-bold lh-1"}>17</div>
<span>Jun</span>
</div>
<div className={"rounded-1 overflow-hidden"}>
<img alt={""} className={"w-100 hover-scale-1-1"} src={"/rivora/images/blog/4.jpg"} />
</div>
<a className={"d-block abs w-100 h-100 top-0 start-0"} href={"/blog/sample-article"}></a>
</div>
<div className={"pt-4 relative"}>
<a href={"/blog/sample-article"}>
<h3>Why Location Matters: Choosing a Hotel for Your Next Trip</h3>
</a>
<p>See how hotel location impacts convenience, accessibility, and overall travel experience.</p>
</div>
</div>
</div>
</div>
</div>
</section>


      </>
    </HotelLayout>
  );
}
