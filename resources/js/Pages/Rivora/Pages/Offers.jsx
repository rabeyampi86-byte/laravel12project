import HotelLayout from '../../../Layouts/HotelLayout';


export default function Offers() {
  return (
    <HotelLayout title={"Offers"}>
      <>


<section className={"jarallax text-light relative rounded-1 overflow-hidden  mt-sm-70 mx-2"}>
<div className={"de-gradient-edge-top"}></div>
<img src={"/rivora/images/background/1.webp"} className={"jarallax-img"} alt={""} />
<div className={"container relative z-2"}>
<div className={"row justify-content-center"}>
<div className={"col-lg-6 text-center"}>
<div className={"subtitle id-color wow fadeInUp mb-2"}>Enjoy Your Stay</div>
<div className={"clearfix"}></div>
<h2 className={"fs-60 fs-xs-8vw wow fadeInUp"} data-wow-delay={".4s"}>Offers</h2>
</div>
</div>
</div>
<div className={"crumb-wrapper"}>
<ul className={"crumb"}>
<li><a href={"/"}>Home</a></li>
<li className={"active"}>Offers</li>
</ul>
</div>
<div className={"sw-overlay op-8"}></div>
</section>
<section className={"relative lines-deco"}>
<div className={"container"}>
<div className={"row g-4"}>

<div className={"col-lg-4"}>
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

<div className={"col-lg-4"}>
<div className={"overflow-hidden rounded-1"}>
<div className={"hover relative"}>
<h3 className={"abs bg-color rounded-3 text-white fs-20 lh-1 p-2 px-3 m-4 top-0 start-0 z-3"}>30% OFF</h3>
<img src={"/rivora/images/offers/2.webp"} className={"w-100 hover-scale-1-1"} alt={""} />
<a href={"/offers/sample-offer"} className={"d-block abs w-100 h-100 top-0 start-0"}></a>
</div>
<div className={"p-40 bg-dark-2 text-light relative"}>
<a className={"text-white"} href={"/offers"}>
<h3>Early Bird Deal</h3>
<p>Save Up to 30% on Rooms</p>
</a>
</div>
</div>
</div>

<div className={"col-lg-4"}>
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

<div className={"col-lg-4"}>
<div className={"overflow-hidden rounded-1"}>
<div className={"hover relative"}>
<h3 className={"abs bg-color rounded-3 text-white fs-20 lh-1 p-2 px-3 m-4 top-0 start-0 z-3"}>15% OFF</h3>
<img src={"/rivora/images/offers/4.webp"} className={"w-100 hover-scale-1-1"} alt={""} />
<a href={"/offers/sample-offer"} className={"d-block abs w-100 h-100 top-0 start-0"}></a>
</div>
<div className={"p-40 bg-dark-2 text-light relative"}>
<a className={"text-white"} href={"/offers"}>
<h3>Spa Escape</h3>
<p>Complimentary Spa Session</p>
</a>
</div>
</div>
</div>

<div className={"col-lg-4"}>
<div className={"overflow-hidden rounded-1"}>
<div className={"hover relative"}>
<img src={"/rivora/images/offers/5.webp"} className={"w-100 hover-scale-1-1"} alt={""} />
<a href={"/offers/sample-offer"} className={"d-block abs w-100 h-100 top-0 start-0"}></a>
</div>
<div className={"p-40 bg-dark-2 text-light relative"}>
<a className={"text-white"} href={"/offers"}>
<h3>Long Stay Offer</h3>
<p>Save More on 5+ Nights</p>
</a>
</div>
</div>
</div>

<div className={"col-lg-4"}>
<div className={"overflow-hidden rounded-1"}>
<div className={"hover relative"}>
<img src={"/rivora/images/offers/6.webp"} className={"w-100 hover-scale-1-1"} alt={""} />
<a href={"/offers/sample-offer"} className={"d-block abs w-100 h-100 top-0 start-0"}></a>
</div>
<div className={"p-40 bg-dark-2 text-light relative"}>
<a className={"text-white"} href={"/offers"}>
<h3>Business Package</h3>
<p>Free Breakfast & Airport Pickup</p>
</a>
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
