import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import CourtCard from '../components/CourtCard';

const SPORTS = [
  {
    sport: 'cricket',
    icon: '🏏',
    gradient: 'from-yellow-500 to-yellow-700',
    img: '/indoorCricket/indoorCricket1.png',
    desc: 'State-of-the-art indoor cricket pitches with climate control, synthetic turf, and bowling machines — playable year-round at any skill level.',
  },
  {
    sport: 'baseball',
    icon: '⚾',
    gradient: 'from-red-600 to-red-800',
    img: '/baseball/baseball1.jpg',
    desc: 'Professional baseball diamonds with clay infields, dugouts, and night lighting. Perfect for leagues and recreational play.',
  },
  {
    sport: 'pickleball',
    icon: '🏓',
    gradient: 'from-green-600 to-green-800',
    img: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600&q=80',
    desc: 'Indoor and outdoor pickleball courts with professional-grade surfaces and equipment rental available on-site.',
    comingSoon: true,
  },
  {
    sport: 'minigolf',
    icon: '⛳',
    gradient: 'from-emerald-500 to-emerald-800',
    img: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=600&q=80',
    desc: 'A fun, challenging mini golf course coming to SMS Sports Complex. Perfect for families, events, and casual competitive play.',
    comingSoon: true,
  },
];

const GALLERY_IMAGES = [
  { url: '/indoorCricket/indoorCricket4.png', label: 'Cricket Pitch' },
  { url: '/indoorCricket/bowlingMachine3.png', label: 'Bowling Machine' },
  { url: '/indoorCricket/indoorCricket5.png', label: 'Coaching Facilities' },
];

function Home() {
  const [featuredCourts, setFeaturedCourts] = useState([]);

  useEffect(() => {
    api
      .get('/courts')
      .then((res) => setFeaturedCourts(res.data.slice(0, 3)))
      .catch(console.error);
  }, []);

  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────────────────────────── */}
      <section
        className="relative bg-cover bg-center min-h-[520px] flex items-center"
        style={{
          backgroundImage:
            "url('/indoorCricket/indoorCricket7.jpeg')",
        }}
      >
        <div className="absolute inset-0 bg-blue-950/75" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
          <p className="text-blue-300 font-semibold uppercase tracking-widest text-sm mb-3">
            Your Premier Sports Booking Platform
          </p>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight mb-5">
            Book Your Perfect<br />
            <span className="text-blue-400">Sports Complex</span>
          </h1>
          <p className="text-blue-100 text-xl mb-8 max-w-lg">
            Cricket, Baseball, or Pickleball  — find and reserve premium courts near you in seconds.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/courts"
              className="bg-blue-500 hover:bg-blue-400 text-white font-bold px-8 py-3 rounded-xl text-lg transition shadow-lg"
            >
              Browse Courts
            </Link>
            <Link
              to="/signup"
              className="bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-3 rounded-xl text-lg transition border border-white/30"
            >
              Get Started Free
            </Link>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap gap-8 mt-12">
            {[['3+', 'Courts Available'], ['3+', 'Sports Offered'], ['5PM–12AM', 'Daily Hours']].map(
              ([val, label]) => (
                <div key={label}>
                  <p className="text-3xl font-extrabold text-white">{val}</p>
                  <p className="text-blue-300 text-sm">{label}</p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* ── Sports We Offer ───────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900">Sports We Offer</h2>
          <p className="text-gray-500 mt-2">Choose your sport and find the perfect court</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SPORTS.map(({ sport, icon, gradient, img, desc, comingSoon }) => (
  <Link
    key={sport}
    to={comingSoon ? "#" : `/courts?sport=${sport}`}
    onClick={(e) => {
      if (comingSoon) e.preventDefault();
    }}
    className={`group rounded-2xl overflow-hidden shadow-lg transition-shadow duration-300 relative ${
      comingSoon ? "cursor-not-allowed" : "hover:shadow-2xl"
    }`}
  >
    <div className={comingSoon ? "blur-[1.5px]" : ""}>
      <div className="relative h-52 overflow-hidden">
        <img
          src={img}
          alt={sport}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        <div className={`absolute inset-0 bg-gradient-to-t ${gradient} opacity-60`} />

        <div className="absolute bottom-4 left-4 flex items-center gap-2">
          <span className="text-4xl">{icon}</span>
          <span className="text-white text-xl font-bold capitalize">
            {sport}
          </span>
        </div>
      </div>

      <div className="p-5 bg-white">
        <p className="text-gray-500 text-sm">{desc}</p>
        <p className="text-blue-600 text-sm font-medium mt-3 group-hover:underline">
          View courts →
        </p>
      </div>
    </div>

    {comingSoon && (
      <div className="absolute top-3 right-3 z-10">
        <span className="bg-white/90 text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow">
          Coming Soon
        </span>
      </div>
    )}
  </Link>
))}
        </div>
      </section>

      {/* ── Photo Gallery ─────────────────────────────────────────────────────── */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-gray-900">Our Facilities</h2>
            <p className="text-gray-500 mt-2">World-class courts for world-class players</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {GALLERY_IMAGES.map(({ url, label }) => (
              <div key={label} className="relative group rounded-xl overflow-hidden h-48">
                <img
                  src={url}
                  alt={label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                  <span className="text-white text-sm font-semibold p-3">{label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Courts ──────────────────────────────────────────────────── */}
      {featuredCourts.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900">Featured Courts</h2>
              <p className="text-gray-500 mt-1">Handpicked courts loved by our community</p>
            </div>
            <Link to="/courts" className="text-blue-600 hover:text-blue-800 font-medium text-sm">
              View all courts →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredCourts.map((court) => (
              <CourtCard key={court._id} court={court} />
            ))}
          </div>
        </section>
      )}

      {/* ── How It Works ─────────────────────────────────────────────────────── */}
      <section className="bg-blue-50 py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-10">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '1', icon: '🔍', title: 'Find a Court', desc: 'Browse courts by sport — cricket, baseball , or pickleball.' },
              { step: '2', icon: '📅', title: 'Pick a Time', desc: 'Choose your date and available time slot.' },
              { step: '3', icon: '✅', title: 'Book & Play', desc: 'Confirm your booking instantly and show up ready to play.' },
            ].map(({ step, icon, title, desc }) => (
              <div key={step} className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="text-4xl mb-3">{icon}</div>
                <div className="inline-block bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded-full mb-3">
                  Step {step}
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{title}</h3>
                <p className="text-gray-500 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────────── */}
      {/* <section className="bg-blue-900 text-white py-16 text-center">
        <h2 className="text-3xl font-extrabold mb-3">Ready to Play?</h2>
        <p className="text-blue-200 text-lg mb-8 max-w-md mx-auto">
          Create a free account today and book your first court in under 60 seconds.
        </p>
        <Link
          to="/signup"
          className="inline-block bg-white text-blue-900 hover:bg-blue-50 font-bold px-10 py-3 rounded-xl text-lg transition shadow-lg"
        >
          Get Started — It's Free
        </Link>
      </section> */}
    </div>
  );
}

export default Home;
