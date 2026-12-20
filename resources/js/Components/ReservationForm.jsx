import { useForm } from '@inertiajs/react';

const roomOptions = [
  ['standard-room','Standard Room | $119/night | 2 Guests'],
  ['superior-room','Superior Room | $129/night | 2 Guests'],
  ['premier-room','Premier Room | $139/night | 2 Guests'],
  ['family-suite','Family Suite | $149/night | 4 Guests'],
  ['luxury-suite','Luxury Suite | $179/night | 2 Guests'],
  ['presidential-suite','Presidential Suite | $199/night | 2 Guests'],
];

export default function ReservationForm({ rooms = []}) {
  const { data, setData, post, processing, errors, wasSuccessful }
   = useForm({ room_slug:'standard-room', check_in:'', check_out:'', adults:1, children:0, rooms_count:1, name:'',
     email:'', phone:'', message:'' });
  function submit(e) { e.preventDefault(); post('/reservation'); }
  return (
    <form id="booking_form" className="form-border" onSubmit={submit}>
      <div className="row g-4 mb-4">
        <div className="col-md-6"><h4>Check-in</h4><input type="date" className="form-control" value={data.check_in} onChange={e=>setData('check_in',e.target.value)} required />{errors.check_in && <small className="text-danger">{errors.check_in}</small>}</div>
        <div className="col-md-6"><h4>Check-out</h4><input type="date" className="form-control" value={data.check_out} onChange={e=>setData('check_out',e.target.value)} required />{errors.check_out && <small className="text-danger">{errors.check_out}</small>}</div>
        <div className="col-md-4"><div className="text-center border-1"><h4>Adults</h4><input type="number" min="1" max="20" className="form-control" value={data.adults} onChange={e=>setData('adults',Number(e.target.value))} /></div></div>
        <div className="col-md-4"><div className="text-center border-1"><h4>Children</h4><input type="number" min="0" max="20" className="form-control" value={data.children} onChange={e=>setData('children',Number(e.target.value))} /></div></div>
        <div className="col-md-4"><div className="text-center border-1"><h4>Rooms</h4><input type="number" min="1" max="10" className="form-control" value={data.rooms_count} onChange={e=>setData('rooms_count',Number(e.target.value))} /></div></div>
      </div>
      <div className="select-room mb-4"><h4>Select Room</h4><select className="form-control" value={data.room_slug} onChange={e=>setData('room_slug',e.target.value)}>{rooms.map(room => (<option key={room.id} value={room.slug}>{room.name} | {room.currency}
        {room.price_per_night}/night
      </option>))}
      </select>{errors.room_slug && <small className="text-danger">{errors.room_slug}</small>}</div>
      <div className="row"><h4>Enter Your Details</h4>
        <div className="col-md-6"><div className="mb-4"><input className="form-control" placeholder="Your Name" value={data.name} onChange={e=>setData('name',e.target.value)} required /></div><div className="mb-4"><input type="email" className="form-control" placeholder="Your Email" value={data.email} onChange={e=>setData('email',e.target.value)} required /></div><div className="mb-4"><input className="form-control" placeholder="Your Phone" value={data.phone} onChange={e=>setData('phone',e.target.value)} required /></div></div>
        <div className="col-md-6"><textarea rows="7" className="form-control" placeholder="Your Message" value={data.message} onChange={e=>setData('message',e.target.value)} /></div>
        <div className="col-md-12"><button type="submit" className="btn-main" disabled={processing}>{processing ? 'Submitting...' : 'Submit Form'}</button>{wasSuccessful && <p className="success mt-3">Your reservation request has been received. We will contact you to confirm availability.</p>}</div>
      </div>
    </form>
  );
}
