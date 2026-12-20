export default function RivoraRoomGrid({ rooms = [] }) {
  if (!rooms.length) return <div className="container"><p>Room information will be available soon.</p></div>;
  return (
    <section>
      <div className="container">
        <div className="row g-4 mb-4 justify-content-center"><div className="col-lg-6 text-center">
          <div className="subtitle mb-0 id-color">Enjoy Your Stay</div><h2>Explore Room</h2>
          <p>Discover a curated selection of elegant rooms designed for comfort. From cozy spaces to refined suites, every detail is crafted for a relaxing stay.</p>
        </div></div>
        <div className="row g-4">
          {rooms.map((room) => (
            <div className="col-md-4" key={room.id}>
              <a href={`/room/${room.slug}`} className="d-block h-100 hover relative">
                <div className="rounded-1 overflow-hidden"><img src={`/rivora/${room.image || 'images/rooms/1.webp'}`} className="w-100 hover-scale-1-2" alt={room.name} /></div>
                <div className="pt-4"><div className="d-flex mb-2 fs-15 justify-content-between">
                  <div className="d-flex"><div className="d-flex align-items-center me-3"><img src="/rivora/images/ui/user.webp" className="w-15px me-2" alt="" />{room.max_adults} guests</div>
                    {room.size_sqft && <div className="d-flex align-items-center"><img src="/rivora/images/ui/floorplan.webp" className="w-15px me-2" alt="" />{room.size_sqft} ft</div>}</div>
                  <div className="d-flex"><div className="fs-20 fw-bold">{room.currency} {room.price_per_night}</div><span>/night</span></div>
                </div><h3 className="mb-2">{room.name}</h3></div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
