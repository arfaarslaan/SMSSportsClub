import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/axios';
import CourtCard from '../components/CourtCard';
import MOCK_COURTS from '../data/mockCourts';

const SPORTS = [
  { value: 'all', label: 'All Sports', icon: '🏅' },
  { value: 'cricket', label: 'Cricket', icon: '🏏' },
  { value: 'baseball', label: 'Baseball', icon: '⚾' },
  { value: 'pickleball', label: 'Pickleball', icon: '🏓', comingSoon: true },
  { value: 'minigolf', label: 'Mini Golf', icon: '⛳', comingSoon: true },
];

const COMING_SOON_SPORTS = new Set(['pickleball', 'minigolf']);

function Courts() {
  const [courts, setCourts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usingMock, setUsingMock] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const activeSport = searchParams.get('sport') || 'all';

  useEffect(() => {
    setLoading(true);
    const query = activeSport !== 'all' ? `?sport=${activeSport}` : '';
    api
      .get(`/courts${query}`)
      .then((res) => {
        if (res.data && res.data.length > 0) {
          setCourts(res.data);
          setUsingMock(false);
        } else {
          // API returned empty — fall back to mock data
          applyMock(activeSport);
        }
      })
      .catch(() => applyMock(activeSport))
      .finally(() => setLoading(false));
  }, [activeSport]);

  function applyMock(sport) {
    const filtered =
      sport === 'all' ? MOCK_COURTS : MOCK_COURTS.filter((c) => c.sport === sport);
    setCourts(filtered);
    setUsingMock(true);
  }

  const handleFilter = (sport) => {
    if (sport === 'all') setSearchParams({});
    else setSearchParams({ sport });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900">Sports Courts</h1>
        <p className="text-gray-500 mt-1">
          Browse and book premium courts — filter by sport to find your perfect match
        </p>
      </div>

      {/* Sport filter tabs */}
      <div className="flex flex-wrap gap-3 mb-8">
        {SPORTS.map(({ value, label, icon, comingSoon }) => (
          <button
            key={value}
            onClick={() => handleFilter(value)}
            className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium border transition ${
              activeSport === value
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400 hover:text-blue-600'
            }`}
          >
            <span>{icon}</span>
            <span>{label}</span>
            {comingSoon && (
              <span className="text-[10px] font-bold bg-amber-400 text-white px-1.5 py-0.5 rounded-full leading-none">
                SOON
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Court count + offline notice */}
      {!loading && !COMING_SOON_SPORTS.has(activeSport) && (
        <div className="flex items-center gap-3 mb-6">
          <p className="text-gray-400 text-sm">
            {courts.length} court{courts.length !== 1 ? 's' : ''} found
          </p>
          {usingMock && (
            <span className="text-xs bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1 rounded-full">
              Showing demo data — backend offline
            </span>
          )}
        </div>
      )}

      {/* Loading spinner */}
      {loading && (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
        </div>
      )}

      {/* Empty state */}
      {!loading && courts.length === 0 && !COMING_SOON_SPORTS.has(activeSport) && (
        <div className="text-center py-20 text-gray-400">
          <p className="text-6xl mb-4">🏟️</p>
          <p className="text-xl font-medium">No courts found</p>
          <p className="text-sm mt-2">Try selecting a different sport</p>
        </div>
      )}

      {/* Coming soon state */}
      {!loading && COMING_SOON_SPORTS.has(activeSport) && (
        <div className="text-center py-24 px-6">
          <p className="text-6xl mb-5">{activeSport === 'minigolf' ? '⛳' : '🏓'}</p>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Coming Soon</h2>
          <p className="text-gray-500 max-w-md mx-auto mb-8">
            {activeSport === 'minigolf' ? 'Mini Golf' : 'Pickleball'} is currently under development. Check back soon for available bookings!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => handleFilter('cricket')}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-xl transition"
            >
              🏏 Browse Cricket Courts
            </button>
            <button
              onClick={() => handleFilter('baseball')}
              className="inline-flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold px-6 py-2.5 rounded-xl transition"
            >
              ⚾ Browse Baseball Courts
            </button>
          </div>
        </div>
      )}

      {/* Court grid */}
      {!loading && courts.length > 0 && !COMING_SOON_SPORTS.has(activeSport) && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courts.map((court) => (
            <CourtCard key={court._id} court={court} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Courts;
