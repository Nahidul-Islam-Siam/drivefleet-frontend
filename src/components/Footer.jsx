import Link from "next/link";

const Footer = () => {
  return (
    <footer className="mt-20 bg-slate-950 px-6 py-16 text-slate-400 md:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-white md:text-7xl">DriveFleet</h1>
          <p className="mt-4 max-w-xl">
            Reliable car rentals, simple booking, and owner tools for managing vehicle listings.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div>
            <h3 className="mb-3 tracking-wide text-white">CONTACT</h3>
            <ul className="space-y-2 text-sm">
              <li>Dhaka, Bangladesh</li>
              <li>support@drivefleet.com</li>
              <li>+880 1700 000 000</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 tracking-wide text-white">QUICK LINKS</h3>
            <ul className="space-y-2">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/cars">Explore Cars</Link></li>
              <li><Link href="/add-car">Add Car</Link></li>
              <li><Link href="/my-bookings">My Bookings</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 tracking-wide text-white">SUPPORT</h3>
            <ul className="space-y-2">
              <li>Help Center</li>
              <li>Rental Policy</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 tracking-wide text-white">SOCIAL</h3>
            <div className="flex gap-5 text-lg text-white">
              <span>X</span>
              <span>in</span>
              <span>f</span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between border-t border-slate-800 pt-6 md:flex-row">
          <p className="text-sm">© 2026 DriveFleet. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
