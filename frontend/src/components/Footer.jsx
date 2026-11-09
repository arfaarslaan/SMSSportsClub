import { Link } from 'react-router-dom';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-blue-950 text-blue-200">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row gap-8 items-start">

        <div >
          <Link to="/" className="inline-flex mb-3">
            <img src="/logo/logo.png" alt="SMS Sports Complex" className="h-10 w-auto object-contain" />
          </Link>
          {/* <p className="text-blue-300 text-xs leading-relaxed">
            A premier multi-sport club dedicated to Cricket, Baseball, and Pickleball. World-class facilities for athletes of every level.
          </p> */}
        </div>

        {/* Contact + Map side by side */}
        <div className="w-full flex flex-col sm:flex-row gap-6">

          {/* Contact Info */}
          <div className="sm:w-1/2">
            <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-3">Contact Us</h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-0.5">📍</span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Sports+Complex+New+York+NY"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-300 hover:text-white transition leading-relaxed"
                >
                  49 Bethpage Rd, Hicksville<br />New York, NY 11801, USA
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-400">✉️</span>
                <a href="mailto:smssportsinc@gmail.com" className="text-blue-300 hover:text-white transition">
                  smssportsinc@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-400">📞</span>
                <a href="tel:+15168528400" className="text-blue-300 hover:text-white transition">
                  +1 (516) 852-8400
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-400">🕐</span>
                <span className="text-blue-300">Mon – Sun: 5:00 PM – 12:00 AM</span>
              </li>
            </ul>
          </div>

          {/* Map embed */}
          <div className="sm:w-1/2">
            <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-3">Find Us</h4>
            <div className="rounded-xl overflow-hidden border border-blue-800 shadow-md">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3021.453966692938!2d-73.5191554!3d40.7740329!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2819d5f992f27%3A0xe16c154b52b40a8c!2sSports%20%26%20More%20LLC!5e0!3m2!1sen!2sus!4v1780109709716!5m2!1sen!2sus"
                width="100%"
                height="130"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-blue-900">
        <div className="max-w-7xl mx-auto px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-blue-400">
          <p>© {year} SMS Sports Complex. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/terms" className="hover:text-white transition">Terms & Conditions</Link>
            <Link to="/privacy" className="hover:text-white transition">Privacy Policy</Link>
            <Link to="/about" className="hover:text-white transition">About Us</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
