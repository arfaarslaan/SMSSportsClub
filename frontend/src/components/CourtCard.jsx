import { Link } from 'react-router-dom';

const SPORT_ICONS = { baseball: '⚾', pickleball: '🏓', cricket: '🏏', minigolf: '⛳' };
const SPORT_BADGE = {
  baseball: 'bg-red-100 text-red-700',
  pickleball: 'bg-green-100 text-green-700',
  cricket: 'bg-yellow-100 text-yellow-800',
  minigolf: 'bg-emerald-100 text-emerald-700',
};

const COMING_SOON_SPORTS = new Set(['pickleball', 'minigolf']);

function CourtCard({ court }) {
  const sportLabel = court.sport.charAt(0).toUpperCase() + court.sport.slice(1);
  const isComingSoon = COMING_SOON_SPORTS.has(court.sport);

  return (
    <div className={`bg-white rounded-2xl shadow-md overflow-hidden group relative ${isComingSoon ? '' : 'hover:shadow-xl transition-shadow duration-300'}`}>
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={court.images[0]}
          alt={court.name}
          className={`w-full h-full object-cover transition-transform duration-300 ${isComingSoon ? 'grayscale opacity-60' : 'group-hover:scale-105'}`}
          onError={(e) => {
            e.target.src = 'https://placehold.co/800x400?text=Court+Image';
          }}
        />
        <span
          className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold ${SPORT_BADGE[court.sport]}`}
        >
          {SPORT_ICONS[court.sport]} {sportLabel}
        </span>
        {isComingSoon && (
          <span className="absolute top-3 right-3 bg-amber-400 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow">
            Coming Soon
          </span>
        )}
      </div>

      {/* Content */}
      <div className={`p-5 ${isComingSoon ? 'opacity-60' : ''}`}>
        <h3 className="text-lg font-bold text-gray-900 mb-1 truncate">{court.name}</h3>
        <p className="text-gray-500 text-sm mb-3 line-clamp-2">{court.description}</p>
        <p className="text-gray-400 text-xs mb-4 flex items-center gap-1">
          <span>📍</span>
          <span className="truncate">{court.location}</span>
        </p>
        <div className="flex items-center justify-between">
          <p className="text-blue-600 font-extrabold text-lg">
            ${court.price}
            <span className="text-gray-400 text-sm font-normal">/hr</span>
          </p>
          {isComingSoon ? (
            <span className="bg-gray-100 text-gray-400 text-sm font-medium px-4 py-2 rounded-lg cursor-not-allowed">
              Unavailable
            </span>
          ) : (
            <Link
              to={`/courts/${court._id}`}
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
            >
              View Details
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default CourtCard;
