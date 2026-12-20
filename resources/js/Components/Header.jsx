import Navigation from './Navigation';

export default function Header() {
  return (
    <header className="transparent header-light">
      <div className="container"><div className="row"><div className="col-md-12">
        <div className="de-flex">
          <div className="de-flex-col"><div id="logo">
            <a href="/"><img className="logo-main" src="/rivora/images/logo-black.webp" alt="Rivora" /><img className="logo-mobile" src="/rivora/images/logo-black.webp" alt="Rivora" /></a>
          </div></div>
          <div className="de-flex-col"><div className="de-flex-col header-col-mid"><div className="de-flex-col header-col-mid"><Navigation /></div></div></div>
          <div className="de-flex-col"><div className="menu_side_area"><a href="/reservation" className="btn-main fx-slide hover-white"><span>Reservation</span></a><span id="menu-btn"></span></div></div>
        </div>
      </div></div></div>
    </header>
  );
}
