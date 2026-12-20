import Header from '../Components/Header';
import Footer from '../Components/Footer';
import { Head } from '@inertiajs/react';
import { useEffect } from 'react';

export default function HotelLayout({ title = 'Rivora Hotel & Resort', children }) {
  useEffect(() => {
    // Recalculate layout-dependent effects after each Inertia page mount.
    window.dispatchEvent(new Event('resize'));
    window.dispatchEvent(new Event('scroll'));
  }, []);

  return (
    <>
      <Head title={title} />
      <Header />
      <main>
        <a href="#" id="back-to-top"></a>
        <div id="de-loader"></div>
        {children}
      </main>
      <Footer />
    </>
  );
}
