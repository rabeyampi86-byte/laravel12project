import { useForm } from '@inertiajs/react';

export default function ContactForm() {
  const { data, setData, post, processing, errors, wasSuccessful } = useForm({ name: '', email: '', phone: '', message: '' });
  function submit(e) { e.preventDefault(); post('/contact'); }
  return (
    <form id="contact_form" className="form-border" onSubmit={submit}>
      <div className="row g-4">
        <div className="col-md-6"><h3 className="fs-18">Name</h3><input className="bg-white form-control" value={data.name} onChange={e=>setData('name',e.target.value)} placeholder="Your Name" required />{errors.name && <small className="text-danger">{errors.name}</small>}</div>
        <div className="col-md-6"><h3 className="fs-18">Email</h3><input type="email" className="bg-white form-control" value={data.email} onChange={e=>setData('email',e.target.value)} placeholder="Your Email" required />{errors.email && <small className="text-danger">{errors.email}</small>}</div>
        <div className="col-md-12"><h3 className="fs-18">Phone</h3><input className="bg-white form-control" value={data.phone} onChange={e=>setData('phone',e.target.value)} placeholder="Your Phone" required /></div>
        <div className="col-md-12"><h3 className="fs-18">Message</h3><textarea className="bg-white form-control h-100px" value={data.message} onChange={e=>setData('message',e.target.value)} placeholder="Your Message" required /></div>
        <div className="col-md-12"><button type="submit" className="btn-main" disabled={processing}>{processing ? 'Sending...' : 'Send Message'}</button>{wasSuccessful && <p className="success mt-3">Your message has been sent successfully.</p>}</div>
      </div>
    </form>
  );
}
