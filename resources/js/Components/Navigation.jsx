export default function Navigation() {
  return (
    <ul id={"mainmenu"}>
<li><a className={"menu-item"} href={"#"}>Home</a>
<ul className={"mega"}>
<li>
<div className={"container"}>
<div className={"sb-menu p-4"}>
<div className={"row g-4"}>
<div className={"col-lg-1-5 col-md-4 col-sm-6 text-center"}>
<div className={"relative hover text-center rounded-5 overflow-hidden soft-shadow"}>
<a className={"p-0"} href={"/home-1"}>
<img src={"/rivora/images/demo/homepage-1.webp"} className={"w-100 relative hover-scale-1-1"} alt={""} />
</a>
</div>
<h6 className={"mt-3"}>Homepage 1</h6>
</div>
<div className={"col-lg-1-5 col-md-4 col-sm-6 text-center"}>
<div className={"relative hover text-center rounded-5 overflow-hidden soft-shadow"}>
<a className={"p-0"} href={"/home-2"}>
<img src={"/rivora/images/demo/homepage-2.webp"} className={"w-100 relative hover-scale-1-1"} alt={""} />
</a>
</div>
<h6 className={"mt-3"}>Homepage 2</h6>
</div>
<div className={"col-lg-1-5 col-md-4 col-sm-6 text-center"}>
<div className={"relative hover text-center rounded-5 overflow-hidden soft-shadow"}>
<a className={"p-0"} href={"/"}>
<img src={"/rivora/images/demo/homepage-3.webp"} className={"w-100 relative hover-scale-1-1"} alt={""} />
</a>
</div>
<h6 className={"mt-3"}>Homepage 3</h6>
</div>
<div className={"col-lg-1-5 col-md-4 col-sm-6 text-center"}>
<div className={"relative hover text-center rounded-5 overflow-hidden soft-shadow"}>
<a className={"p-0"} href={"/home-4"}>
<img src={"/rivora/images/demo/homepage-4.webp"} className={"w-100 relative hover-scale-1-1"} alt={""} />
</a>
</div>
<h6 className={"mt-3"}>Homepage 4</h6>
</div>
<div className={"col-lg-1-5 col-md-4 col-sm-6 text-center"}>
<div className={"relative hover text-center rounded-5 overflow-hidden soft-shadow"}>
<a className={"p-0"} href={"/home-5"}>
<img src={"/rivora/images/demo/homepage-5.webp"} className={"w-100 relative hover-scale-1-1"} alt={""} />
</a>
</div>
<h6 className={"mt-3 new"}>Homepage 5</h6>
</div>
</div>
</div>
</div>
</li>
</ul>
</li>
<li><a className={"menu-item"} href={"/rooms"}>Rooms</a>
<ul>
<li><a className={"menu-item"} href={"/rooms"}>Rooms Default</a></li>
<li><a className={"menu-item new"} href={"/rooms/interactive"}>Interactive</a></li>
<li><a className={"menu-item"} href={"/rooms/list"}>Rooms List</a></li>
<li><a className={"menu-item"} href={"/rooms/split"}>Rooms Split</a></li>
<li><a className={"menu-item"} href={"/rooms/slider"}>Rooms Slider</a></li>
<li><a className={"menu-item"} href={"/room/standard-room"}>Single Room</a></li>
</ul>
</li>
<li><a className={"menu-item"} href={"/reservation"}>Reservation</a></li>
<li><a className={"menu-item"} href={"#"}>Pages</a>
<ul>
<li><a className={"menu-item"} href={"/about"}>About Us</a></li>
<li><a className={"menu-item"} href={"/facilities"}>Facilities</a></li>
<li><a className={"menu-item"} href={"/offers"}>Offers</a></li>
<li><a className={"menu-item"} href={"/gallery"}>Gallery</a></li>
<li><a className={"menu-item"} href={"/gallery/carousel"}>Gallery Carousel</a></li>
<li><a className={"menu-item"} href={"/testimonials"}>Testimonials</a></li>
</ul>
</li>
<li><a className={"menu-item"} href={"/blog"}>Blog</a></li>
<li><a className={"menu-item"} href={"/contact"}>Contact</a></li>
</ul>
  );
}
