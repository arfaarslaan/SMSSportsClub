import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import MOCK_COURTS from '../data/mockCourts';

const SPORT_ICONS = { baseball: '⚾', pickleball: '🏓', cricket: '🏏', minigolf: '⛳' };
const SPORT_BADGE = {
  baseball: 'bg-red-100 text-red-700',
  pickleball: 'bg-green-100 text-green-700',
  cricket: 'bg-yellow-100 text-yellow-800',
  minigolf: 'bg-emerald-100 text-emerald-700',
};

const COMING_SOON_SPORTS = new Set(['pickleball', 'minigolf']);

function CourtDetail() {
  const { id } = useParams();
  const [court, setCourt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get(`/courts/${id}`)
      .then((res) => setCourt(res.data))
      .catch(() => {
        // Fall back to mock data
        const mock = MOCK_COURTS.find((c) => c._id === id);
        if (mock) setCourt(mock);
        else navigate('/courts');
      })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
      </div>
    );
  }

  if (!court) return null;

  const sportLabel = court.sport.charAt(0).toUpperCase() + court.sport.slice(1);
  const isComingSoon = COMING_SOON_SPORTS.has(court.sport);

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6 flex items-center gap-2">
        <Link to="/courts" className="hover:text-blue-600 transition">
          Courts
        </Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">{court.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* ── Image Gallery ─────────────────────────────────────────────────── */}
        <div>
          <div className="rounded-2xl overflow-hidden h-72 bg-gray-100">
            <img
              src={court.images[activeImg]}
              alt={court.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = 'https://placehold.co/800x400?text=Court+Image';
              }}
            />
          </div>
          {court.images.length > 1 && (
            <div className="flex gap-2 mt-3">
              {court.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImg(idx)}
                  className={`rounded-lg overflow-hidden h-16 w-24 border-2 transition flex-shrink-0 ${
                    activeImg === idx ? 'border-blue-500' : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── Court Info ────────────────────────────────────────────────────── */}
        <div>
          {/* Sport badge */}
          <div className="flex items-center gap-2 mb-3">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${SPORT_BADGE[court.sport]}`}
            >
              {SPORT_ICONS[court.sport]} {sportLabel}
            </span>
            {court.available ? (
              <span className="bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                Available
              </span>
            ) : (
              <span className="bg-gray-100 text-gray-500 text-xs font-semibold px-2.5 py-1 rounded-full">
                Unavailable
              </span>
            )}
          </div>

          <h1 className="text-3xl font-extrabold text-gray-900 mb-3">{court.name}</h1>

          <p className="text-gray-400 text-sm flex items-center gap-1 mb-4">
            <span>📍</span>
            <span>{court.location}</span>
          </p>

          <p className="text-gray-600 leading-relaxed mb-6">{court.description}</p>

          {/* Amenities */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
              Amenities
            </h3>
            <div className="flex flex-wrap gap-2">
              {court.amenities.map((amenity) => (
                <span
                  key={amenity}
                  className="bg-gray-100 text-gray-600 text-xs px-3 py-1.5 rounded-full flex items-center gap-1"
                >
                  <span className="text-green-500">✓</span>
                  {amenity}
                </span>
              ))}
            </div>
          </div>

          {/* Pricing & CTA */}
          <div className={`border rounded-2xl p-6 ${isComingSoon ? 'bg-amber-50 border-amber-200' : 'bg-blue-50 border-blue-100'}`}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-gray-500 text-sm">Price per hour</p>
                <p className={`text-4xl font-extrabold ${isComingSoon ? 'text-gray-400' : 'text-blue-600'}`}>
                  ${court.price}
                  <span className="text-gray-400 text-base font-normal">/hr</span>
                </p>
              </div>
              <div className="text-right text-sm text-gray-500">
                <p>Open daily</p>
                <p className="font-medium text-gray-700">6:00 AM – 10:00 PM</p>
              </div>
            </div>

            {isComingSoon ? (
              <div className="text-center">
                <div className="bg-amber-100 border border-amber-300 rounded-xl py-4 px-5 mb-3">
                  <p className="text-amber-800 font-bold text-base mb-1">Coming Soon</p>
                  <p className="text-amber-700 text-sm">
                    {sportLabel} courts are not yet available for booking. We&apos;re working hard to open them up — stay tuned!
                  </p>
                </div>
                <Link
                  to="/courts"
                  className="block w-full text-center bg-gray-800 hover:bg-gray-900 text-white font-semibold py-2.5 rounded-xl transition"
                >
                  Browse Available Courts
                </Link>
              </div>
            ) : user ? (
              <Link
                to={`/book/${court._id}`}
                className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition text-lg"
              >
                Book This Court
              </Link>
            ) : (
              <div>
                <Link
                  to="/login"
                  state={{ from: { pathname: `/book/${court._id}` } }}
                  className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition text-lg mb-2"
                >
                  Login to Book
                </Link>
                <p className="text-center text-gray-400 text-xs">
                  Don&apos;t have an account?{' '}
                  <Link to="/signup" className="text-blue-600 hover:underline">
                    Sign up free
                  </Link>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourtDetail;
