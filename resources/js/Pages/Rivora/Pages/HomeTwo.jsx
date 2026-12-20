import HotelLayout from '../../../Layouts/HotelLayout';


export default function HomeTwo() {
  return (
    <HotelLayout title={"Rivora Homepage 2"}>
      <>


<section className={"no-top no-bottom relative rounded-1 overflow-hidden mt-80 mt-sm-50 mx-2"}>
<div className={"mh-800"}>
<div className={"swiper"}>
<div className={"swiper-wrapper"}>

<div className={"swiper-slide text-light"}>
<div className={"swiper-inner"} data-bgimage={"url(/rivora/images/slider/1.webp)"}>
<div className={"sw-caption"}>
<div className={"container"}>
<div className={"row gx-5 align-items-center justify-content-center"}>
<div className={"col-lg-8"}>
<div className={"sw-text-wrapper text-center"}>
<h1 className={"wow anim-order-1"}>
                                                        Experience Comfort, Style, and Luxury in Every Stay
                                                    </h1>
</div>
</div>
<div className={"col-lg-6"}>
<div className={"wow anim-order-2 text-center"}>
<div className={"bg-blur rounded-1 p-4"}>
<p className={"text-white mb-0"}>
                                                            From elegant rooms to personalized services, our hotel delivers a relaxing stay designed for comfort, convenience, and unforgettable moments.
                                                        </p>
</div>
<div className={"spacer-double"}></div>
<div className={"spacer-double"}></div>
<div className={"spacer-double"}></div>
<div className={"spacer-single"}></div>
</div>
</div>
</div>
</div>
</div>
<div className={"sw-overlay op-4"}></div>
</div>
</div>

<div className={"swiper-slide text-light"}>
<div className={"swiper-inner"} data-bgimage={"url(/rivora/images/slider/2.webp)"}>
<div className={"sw-caption"}>
<div className={"container"}>
<div className={"row gx-5 align-items-center justify-content-center"}>
<div className={"col-lg-8"}>
<div className={"sw-text-wrapper text-center"}>
<h1 className={"wow anim-order-1"}>
                                                        Where Thoughtful Design Meets Exceptional Hospitality
                                                    </h1>
</div>
</div>
<div className={"col-lg-6"}>
<div className={"wow anim-order-2 text-center"}>
<div className={"bg-blur rounded-1 p-4"}>
<p className={"text-white mb-0"}>
                                                            Enjoy carefully crafted spaces, modern amenities, and attentive service that transform every visit into a truly memorable experience.
                                                        </p>
</div>
<div className={"spacer-double"}></div>
<div className={"spacer-double"}></div>
<div className={"spacer-double"}></div>
<div className={"spacer-single"}></div>
</div>
</div>
</div>
</div>
</div>
<div className={"sw-overlay op-4"}></div>
</div>
</div>
</div>
<div className={"swiper-pagination"}></div>
<div className={"swiper-button-prev"}></div>
<div className={"swiper-button-next"}></div>
</div>
<div className={"abs w-100 bottom-0 z-2 mb-5 sm-hide"}>
<div className={"container"}>
<div className={"row"}>
<div className={"col-lg-12"}>
<div className={"bg-default p-40 rounded-1"}>
<form name={"contactForm"} id={"contact_form"} method={"post"} action={"#"}>
<div className={"row g-4 align-items-end"}>
<div className={"col-md-1-5"}>
<div className={"tefs-18 text-dark fw-500 mb-10"}>Check In</div>
<input type={"text"} id={"checkin"} className={"form-control"} required={""} />
</div>
<div className={"col-md-1-5"}>
<div className={"tefs-18 text-dark fw-500 mb-10"}>Check Out</div>
<input type={"text"} id={"checkout"} className={"form-control"} required={""} />
</div>
<div className={"col-md-1-5"}>
<div className={"tefs-18 text-dark fw-500 mb-10"}>Rooms</div>
<select name={"rooms"} id={"rooms"} className={"form-control"}>
<option value={"1"}>1</option>
<option value={"2"}>2</option>
<option value={"3"}>3</option>
<option value={"4"}>4</option>
<option value={"5"}>5</option>
<option value={"6"}>6</option>
<option value={"7"}>7</option>
<option value={"8"}>8</option>
<option value={"9"}>9</option>
<option value={"10"}>10</option>
</select>
</div>
<div className={"col-md-1-5"}>
<div className={"tefs-18 text-dark fw-500 mb-10"}>Guests</div>
<select name={"guests"} id={"guests"} className={"form-control"}>
<option value={"1"}>1</option>
<option value={"2"}>2</option>
<option value={"3"}>3</option>
<option value={"4"}>4</option>
<option value={"5"}>5</option>
<option value={"6"}>6</option>
<option value={"7"}>7</option>
<option value={"8"}>8</option>
<option value={"9"}>9</option>
<option value={"10"}>10</option>
</select>
</div>
<div className={"col-md-1-5"}>
<div id={"submit"}>
<input type={"submit"} id={"send_message"} value={"Check Availability"} className={"btn-main w-100"} />
</div>
</div>
</div>
</form>
</div>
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
<div className={"subtitle mb-0 id-color wow fadeInUp"} data-wow-delay={".0s"}>Enjoy Your Stay</div>
<h2 className={"wow fadeInUp"} data-wow-delay={".2s"}>Explore Room</h2>
<p className={"cwow fadeInUp"} data-wow-delay={".4s"}>
                            Discover a curated selection of elegant rooms designed for comfort. From cozy spaces to refined suites, every detail is crafted for a relaxing stay.
                        </p>
</div>
</div>
<div className={"row g-4"}>

<div className={"room-item hover p-2 rounded-1 bg-white mb-4"}>
<div className={"row g-5 align-items-center"}>
<div className={"col-md-4"}>
<a href={"/room/standard-room"} className={"d-block hover relative"}>
<div className={"rounded-1 overflow-hidden"}>
<img src={"/rivora/images/rooms/1.webp"} className={"w-100 hover-scale-1-2"} alt={""} />
</div>
</a>
</div>
<div className={"col-md-8"}>
<div className={"p-4"}>
<div className={"row justify-content-between"}>
<div className={"col-md-6"}>
<h3 className={"m-0"}>Standard Room</h3>
<span className={"d-stars id-color d-block"}>
<i className={"icofont-star"}></i><i className={"icofont-star"}></i>
<i className={"icofont-star"}></i><i className={"icofont-star"}></i>
<i className={"icofont-star"}></i>
</span>
<p className={"pb-0"}>
                                                Elegant and cozy room designed for comfort and relaxation, featuring tasteful interiors and a warm, inviting atmosphere.
                                            </p>
</div>
<div className={"col-md-4"}>
<div className={"fs-15"}>
<div className={"d-flex align-items-center mb-1"}>
<img src={"/rivora/images/ui/user.webp"} className={"w-15px me-2"} alt={""} />2 guests
                                                </div>
<div className={"d-flex align-items-center mb-1"}>
<img src={"/rivora/images/ui/floorplan.webp"} className={"w-15px me-2"} alt={""} />28 ft
                                                </div>
<div className={"d-flex align-items-center"}>
<div className={"fs-24 fw-bold mb-0 me-1"}>$109</div><span>/night</span>
</div>
<div className={"spacer-single"}></div>
<a href={"/room/standard-room"} className={"btn-main fx-slide hover-white"}><span>Select Room</span></a>
</div>
</div>
</div>
</div>
</div>
</div>
</div>

<div className={"room-item hover p-2 rounded-1 bg-white mb-4"}>
<div className={"row g-5 align-items-center"}>
<div className={"col-md-4"}>
<a href={"/room/standard-room"} className={"d-block hover relative"}>
<div className={"rounded-1 overflow-hidden position-relative"}>
<span className={"abs bg-color text-white fs-14 p-2 px-3 m-3 rounded-3 top-0 start-0 z-3"}>
                                            Best Selling
                                        </span>
<img src={"/rivora/images/rooms/2.webp"} className={"w-100 hover-scale-1-2"} alt={""} />
</div>
</a>
</div>
<div className={"col-md-8"}>
<div className={"p-4"}>
<div className={"row justify-content-between"}>
<div className={"col-md-6"}>
<h3 className={"m-0"}>Superior Room</h3>
<span className={"d-stars id-color d-block"}>
<i className={"icofont-star"}></i><i className={"icofont-star"}></i>
<i className={"icofont-star"}></i><i className={"icofont-star"}></i>
<i className={"icofont-star"}></i>
</span>
<p className={"pb-0"}>
                                                Refined space with premium amenities and modern design, offering enhanced comfort for a more enjoyable stay.
                                            </p>
</div>
<div className={"col-md-4"}>
<div className={"fs-15"}>
<div className={"d-flex align-items-center mb-1"}>
<img src={"/rivora/images/ui/user.webp"} className={"w-15px me-2"} alt={""} />2 guests
                                                </div>
<div className={"d-flex align-items-center mb-1"}>
<img src={"/rivora/images/ui/floorplan.webp"} className={"w-15px me-2"} alt={""} />28 ft
                                                </div>
<div className={"d-flex align-items-center"}>
<div className={"fs-24 fw-bold mb-0 me-1"}>$129</div><span>/night</span>
</div>
<div className={"spacer-single"}></div>
<a href={"/room/standard-room"} className={"btn-main fx-slide hover-white"}><span>Select Room</span></a>
</div>
</div>
</div>
</div>
</div>
</div>
</div>

<div className={"room-item hover p-2 rounded-1 bg-white mb-4"}>
<div className={"row g-5 align-items-center"}>
<div className={"col-md-4"}>
<a href={"/room/standard-room"} className={"d-block hover relative"}>
<div className={"rounded-1 overflow-hidden"}>
<img src={"/rivora/images/rooms/3.webp"} className={"w-100 hover-scale-1-2"} alt={""} />
</div>
</a>
</div>
<div className={"col-md-8"}>
<div className={"p-4"}>
<div className={"row justify-content-between"}>
<div className={"col-md-6"}>
<h3 className={"m-0"}>Executive Room</h3>
<span className={"d-stars id-color d-block"}>
<i className={"icofont-star"}></i><i className={"icofont-star"}></i>
<i className={"icofont-star"}></i><i className={"icofont-star"}></i>
<i className={"icofont-star"}></i>
</span>
<p className={"pb-0"}>
                                                Ideal for business travelers, combining comfort and functionality with a calm and well-designed interior.
                                            </p>
</div>
<div className={"col-md-4"}>
<div className={"fs-15"}>
<div className={"d-flex align-items-center mb-1"}>
<img src={"/rivora/images/ui/user.webp"} className={"w-15px me-2"} alt={""} />2 guests
                                                </div>
<div className={"d-flex align-items-center mb-1"}>
<img src={"/rivora/images/ui/floorplan.webp"} className={"w-15px me-2"} alt={""} />28 ft
                                                </div>
<div className={"d-flex align-items-center"}>
<div className={"fs-24 fw-bold mb-0 me-1"}>$149</div><span>/night</span>
</div>
<div className={"spacer-single"}></div>
<a href={"/room/standard-room"} className={"btn-main fx-slide hover-white"}><span>Select Room</span></a>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
<section className={"text-light jarallax mx-2 rounded-1 overflow-hidden"}>
<img src={"/rivora/images/background/1.webp"} className={"jarallax-img"} alt={""} />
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
<span className={"timer"} data-to={"180"} data-speed={"3000"}>0</span>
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
<span className={"timer"} data-to={"8500"} data-speed={"3000"}>0</span>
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
<span className={"timer"} data-to={"65"} data-speed={"3000"}>0</span>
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
<img src={"/rivora/images/offers/1.webp"} className={"w-100 hover-scale-1-1"} alt={""} />
<a href={"/offers/sample-offer"} className={"d-block abs w-100 h-100 top-0 start-0"}></a>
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
<img src={"/rivora/images/offers/2.webp"} className={"w-100 hover-scale-1-1"} alt={""} />
<a href={"/offers/sample-offer"} className={"d-block abs w-100 h-100 top-0 start-0"}></a>
</div>
</div>
</div>
<div className={"col-lg-4 wow fadeInUp"} data-wow-delay={".6s"}>
<div className={"overflow-hidden rounded-1"}>
<div className={"hover relative"}>
<img src={"/rivora/images/offers/3.webp"} className={"w-100 hover-scale-1-1"} alt={""} />
<a href={"/offers/sample-offer"} className={"d-block abs w-100 h-100 top-0 start-0"}></a>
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
<section className={"p-0 mx-2"} aria-label={"section"}>
<div className={"container-fluid"}>
<div className={"row"}>
<div className={"col-lg-12"}>
<a className={"d-block hover popup-youtube overflow-hidden rounded-1"} href={"https://www.youtube.com/watch?v=C6rf51uHWJg"}>
<div className={"relative overflow-hidden"}>
<div className={"absolute start-0 w-100 abs-middle fs-36 text-white text-center z-2"}>
<div className={"player bg-color no-border circle wow scaleIn"}><span></span></div>
</div>
<div className={"absolute w-100 h-100 top-0 bg-dark hover-op-05"}></div>
<img src={"/rivora/images/background/2.webp"} className={"w-100 hover-scale-1-1"} alt={""} />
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
<img src={"/rivora/images/blog/1.jpg"} className={"w-100 hover-scale-1-1"} alt={""} />
</div>
<a href={"/blog/sample-article"} className={"d-block abs w-100 h-100 top-0 start-0"}></a>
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
<img src={"/rivora/images/blog/2.jpg"} className={"w-100 hover-scale-1-1"} alt={""} />
</div>
<a href={"/blog/sample-article"} className={"d-block abs w-100 h-100 top-0 start-0"}></a>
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
<img src={"/rivora/images/blog/3.jpg"} className={"w-100 hover-scale-1-1"} alt={""} />
</div>
<a href={"/blog/sample-article"} className={"d-block abs w-100 h-100 top-0 start-0"}></a>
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
<img src={"/rivora/images/blog/4.jpg"} className={"w-100 hover-scale-1-1"} alt={""} />
</div>
<a href={"/blog/sample-article"} className={"d-block abs w-100 h-100 top-0 start-0"}></a>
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
