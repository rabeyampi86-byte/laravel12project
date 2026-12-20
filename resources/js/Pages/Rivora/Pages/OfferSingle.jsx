import HotelLayout from '../../../Layouts/HotelLayout';


export default function OfferSingle() {
  return (
    <HotelLayout title={"Offer Details"}>
      <>


<section className={"jarallax text-light relative rounded-1 overflow-hidden  mt-sm-70 mx-2"}>
<div className={"de-gradient-edge-top"}></div>
<img src={"/rivora/images/background/1.webp"} className={"jarallax-img"} alt={""} />
<div className={"container relative z-2"}>
<div className={"row justify-content-center"}>
<div className={"col-lg-8 text-center"}>
<div className={"subtitle id-color wow fadeInUp mb-2"}>20% Off Weekend Packages</div>
<div className={"clearfix"}></div>
<h2 className={"fs-60 fs-xs-8vw wow fadeInUp"} data-wow-delay={".4s"}>Romantic Stay</h2>
</div>
</div>
</div>
<div className={"crumb-wrapper"}>
<ul className={"crumb"}>
<li><a href={"/"}>Home</a></li>
<li className={"active"}>Blog</li>
</ul>
</div>
<div className={"sw-overlay op-8"}></div>
</section>
<section>
<div className={"container"}>
<div className={"row g-5"}>

<div className={"col-lg-8"}>
<p className={"text-muted mb-4"}>
</p>
<p>
                            Enjoy a memorable romantic getaway designed for couples seeking comfort,
                            intimacy, and unforgettable moments. Our Romantic Stay package combines
                            elegant accommodation, fine dining, and thoughtful touches to make your
                            weekend truly special.
                        </p>
<h3 className={"mt-4"}>What’s Included</h3>
<ul className={"ul-check"}>
<li className={"mb-2"}>Luxury room with romantic setup</li>
<li className={"mb-2"}>Complimentary wine on arrival</li>
<li className={"mb-2"}>Candlelight dinner for two</li>
<li className={"mb-2"}>Late check-out (subject to availability)</li>
<li className={"mb-2"}>Daily breakfast</li>
</ul>
<h3 className={"mt-4"}>Terms & Conditions</h3>
<ul className={"ul-check"}>
<li>Valid for weekend stays only</li>
<li>Advance reservation required</li>
<li>Offer cannot be combined with other promotions</li>
<li>Subject to availability</li>
</ul>
</div>

<div className={"col-lg-4"}>
<div className={"bg-white rounded-1 p-40"}>
<h3 className={"mb-4"}>Book This Offer</h3>
<div className={"mb-3"}>
<h2 className={"mb-0"}>
                                    20% OFF
                                </h2>
                                Limited time weekend offer
                            </div>
<div className={"mb-3"}>
<a href={"#"} className={"btn-main fx-slide w-100"}><span>Book Now</span></a>
<a href={"#"} className={"btn-main bg-light text-dark fx-slide w-100"}><span>Contact Us</span></a>
</div>
<p className={"small text-muted mb-0"}>
                                Need help? Call us anytime or send an inquiry through our contact page.
                            </p>
</div>
</div>
</div>
</div>
</section>


      </>
    </HotelLayout>
  );
}
