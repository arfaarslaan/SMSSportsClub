import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { getVenueDateString } from '../utils/timezone';

const SPORT_COLORS = {
  cricket:   { badge: 'bg-yellow-100 text-yellow-800', icon: '🏏' },
  baseball:  { badge: 'bg-red-100 text-red-700',       icon: '⚾' },
  pickleball:{ badge: 'bg-green-100 text-green-700',   icon: '🏓' },
};

const COMING_SOON = new Set(['pickleball', 'minigolf']);

// Standard 1-hour slots 5 PM – 12 AM
const HOUR_SLOTS = Array.from({ length: 7 }, (_, i) => {
  const h = i + 17;
  const pad = (n) => String(n).padStart(2, '0');
  const end = h + 1 === 24 ? '00' : pad(h + 1);
  return `${pad(h)}:00-${end}:00`;
});

function formatSlotDisplay(slot) {
  const [start, end] = slot.split('-');
  return `${start} – ${end}`;
}

function isSlotBlocked(slot, bookedSlots) {
  const toMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const [sS, sE] = slot.split('-').map(toMin);
  return bookedSlots.some((b) => {
    const [bS, bE] = b.split('-').map(toMin);
    return sS < bE && sE > bS;
  });
}

function formatDateStr(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAY_NAMES = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

function BookingCalendar() {
  const todayStr = getVenueDateString();
  const [todayYear, todayMonth] = todayStr.split('-').map(Number);
  const navigate = useNavigate();
  const { user } = useAuth();

  const [year, setYear] = useState(todayYear);
  const [month, setMonth] = useState(todayMonth - 1);
  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [sportFilter, setSportFilter] = useState('all');

  const [courts, setCourts] = useState([]);
  const [datesWithBookings, setDatesWithBookings] = useState(new Set());
  const [courtAvailability, setCourtAvailability] = useState({});
  const [loadingSlots, setLoadingSlots] = useState(false);

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const trailingCells = (firstDay + daysInMonth) % 7 === 0 ? 0 : 7 - ((firstDay + daysInMonth) % 7);

  // Fetch courts once
  useEffect(() => {
    api.get('/courts').then((res) => setCourts(res.data || [])).catch(() => {});
  }, []);

  // Fetch dates with bookings when month/year changes
  useEffect(() => {
    api.get(`/bookings/dates?year=${year}&month=${month + 1}`)
      .then((res) => setDatesWithBookings(new Set(res.data)))
      .catch(() => setDatesWithBookings(new Set()));
  }, [year, month]);

  // Fetch availability for all courts on the selected date
  useEffect(() => {
    if (courts.length === 0) return;
    setLoadingSlots(true);
    Promise.all(
      courts.map((c) =>
        api.get(`/bookings/availability/${c._id}?date=${selectedDate}`)
          .then((res) => ({ id: c._id, booked: res.data }))
          .catch(() => ({ id: c._id, booked: [] }))
      )
    ).then((results) => {
      const map = {};
      results.forEach(({ id, booked }) => { map[id] = booked; });
      setCourtAvailability(map);
    }).finally(() => setLoadingSlots(false));
  }, [selectedDate, courts]);

  const activeCourts = courts.filter((c) => !COMING_SOON.has(c.sport));
  const filteredCourts = sportFilter === 'all'
    ? activeCourts
    : activeCourts.filter((c) => c.sport === sportFilter);

  const availableSports = [...new Set(activeCourts.map((c) => c.sport))];

  let totalAvailable = 0;
  let totalBooked = 0;
  filteredCourts.forEach((c) => {
    const booked = courtAvailability[c._id] || [];
    HOUR_SLOTS.forEach((slot) => {
      isSlotBlocked(slot, booked) ? totalBooked++ : totalAvailable++;
    });
  });

  const selectedDateDisplay = new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  function prevMonth() {
    if (month === 0) { setMonth(11); setYear((y) => y - 1); }
    else setMonth((m) => m - 1);
  }

  function nextMonth() {
    if (month === 11) { setMonth(0); setYear((y) => y + 1); }
    else setMonth((m) => m + 1);
  }

  function handleBook(court, slot) {
    if (!user) {
      navigate('/login', { state: { from: { pathname: '/calendar' } } });
      return;
    }
    navigate(`/book/${court._id}?date=${selectedDate}&slot=${encodeURIComponent(slot)}`);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section
        className="relative bg-cover bg-center min-h-[260px] flex items-center"
        style={{ backgroundImage: "url('/indoorCricket/indoorCricket4.jpeg')" }}
      >
        <div className="absolute inset-0 bg-blue-950/80" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-14">
          <p className="text-blue-300 font-semibold uppercase tracking-widest text-sm mb-3">Reserve Your Slot</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-3">
            Booking <span className="text-blue-400">Calendar</span>
          </h1>
          <p className="text-blue-100 text-lg max-w-xl">
            Browse real-time court availability and book your slot instantly.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Sport filter */}
        <div className="flex flex-wrap gap-2 mb-8 items-center">
          <span className="text-gray-600 text-sm font-medium mr-2">Filter by Sport:</span>
          <button
            onClick={() => setSportFilter('all')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${sportFilter === 'all' ? 'bg-blue-600 text-white shadow-sm' : 'bg-white text-gray-600 hover:bg-blue-50 border border-gray-200'}`}
          >
            All
          </button>
          {availableSports.map((s) => (
            <button key={s} onClick={() => setSportFilter(s)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition capitalize ${sportFilter === s ? 'bg-blue-600 text-white shadow-sm' : 'bg-white text-gray-600 hover:bg-blue-50 border border-gray-200'}`}
            >
              {SPORT_COLORS[s]?.icon} {s}
            </button>
          ))}
        </div>

        {/* Auth notice */}
        {!user && (
          <div className="mb-6 bg-blue-50 border border-blue-200 rounded-xl px-5 py-3 text-sm text-blue-700 flex items-center gap-2">
            <span>🔒</span>
            <span>
              You need to{' '}
              <button onClick={() => navigate('/login')} className="font-semibold underline">log in</button>
              {' '}to book a slot.
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Calendar */}
          <div className="lg:col-span-3 bg-white rounded-2xl shadow-md p-6">
            <div className="flex items-center justify-between mb-6">
              <button onClick={prevMonth} className="p-2 rounded-xl hover:bg-gray-100 transition text-gray-600 text-xl">‹</button>
              <h2 className="text-xl font-extrabold text-gray-900">{MONTH_NAMES[month]} {year}</h2>
              <button onClick={nextMonth} className="p-2 rounded-xl hover:bg-gray-100 transition text-gray-600 text-xl">›</button>
            </div>

            <div className="grid grid-cols-7 mb-2">
              {DAY_NAMES.map((d) => (
                <div key={d} className="text-center text-xs font-semibold text-gray-400 py-1">{d}</div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: firstDay }).map((_, i) => <div key={`e-${i}`} className="py-2" />)}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const ds = formatDateStr(year, month, day);
                const isToday = ds === todayStr;
                const isSelected = ds === selectedDate;
                const hasBooking = datesWithBookings.has(ds);
                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDate(ds)}
                    className={`relative flex flex-col items-center justify-center rounded-xl py-2 text-sm font-medium transition
                      ${isSelected ? 'bg-blue-600 text-white shadow-md' : isToday ? 'bg-blue-50 text-blue-700 ring-2 ring-blue-300' : 'hover:bg-gray-100 text-gray-700'}`}
                  >
                    {day}
                    {!isSelected && hasBooking && (
                      <span className="w-1 h-1 rounded-full bg-red-400 inline-block mt-0.5" />
                    )}
                  </button>
                );
              })}
              {Array.from({ length: trailingCells }).map((_, i) => <div key={`t-${i}`} className="py-2" />)}
            </div>

            <div className="mt-6 flex flex-wrap gap-4 text-xs text-gray-500 border-t pt-4">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-400 inline-block" /> Has bookings</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-md bg-blue-600 inline-block" /> Selected day</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-md ring-2 ring-blue-300 inline-block" /> Today</span>
            </div>
          </div>

          {/* Slot panel */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="bg-white rounded-2xl shadow-md p-5">
              <h3 className="text-base font-extrabold text-gray-900 mb-2">{selectedDateDisplay}</h3>
              <div className="flex gap-3 text-xs mt-1">
                <span className="flex items-center gap-1 bg-green-50 text-green-700 px-2.5 py-1 rounded-full font-semibold">
                  ✓ {totalAvailable} Available
                </span>
                <span className="flex items-center gap-1 bg-red-50 text-red-500 px-2.5 py-1 rounded-full font-semibold">
                  ✗ {totalBooked} Booked
                </span>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-md flex-1 overflow-hidden">
              {loadingSlots ? (
                <div className="flex items-center justify-center h-40">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
                </div>
              ) : filteredCourts.length === 0 ? (
                <div className="p-6 text-center text-gray-400">No courts available.</div>
              ) : (
                <div className="overflow-y-auto max-h-[520px]">
                  {filteredCourts.map((court) => {
                    const booked = courtAvailability[court._id] || [];
                    const info = SPORT_COLORS[court.sport] || {};
                    return (
                      <div key={court._id}>
                        <div className="flex items-center gap-2 px-5 py-2.5 sticky top-0 bg-white border-b border-gray-100 z-10">
                          <span>{info.icon}</span>
                          <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${info.badge}`}>
                            {court.name}
                          </span>
                          <span className="text-xs text-gray-400 ml-auto">${court.price}/hr</span>
                        </div>
                        {HOUR_SLOTS.map((slot) => {
                          const blocked = isSlotBlocked(slot, booked);
                          return (
                            <div
                              key={slot}
                              className={`flex items-center justify-between px-5 py-2.5 border-b border-gray-50 transition ${blocked ? 'opacity-50 bg-gray-50' : 'hover:bg-gray-50'}`}
                            >
                              <p className="text-sm font-medium text-gray-700">{formatSlotDisplay(slot)}</p>
                              <div className="flex items-center gap-2">
                                {blocked ? (
                                  <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-red-50 text-red-500">
                                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 inline-block" /> Booked
                                  </span>
                                ) : (
                                  <>
                                    <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-green-100 text-green-700">
                                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" /> Available
                                    </span>
                                    <button
                                      onClick={() => handleBook(court, slot)}
                                      className="text-xs bg-blue-600 hover:bg-blue-700 text-white font-semibold px-3 py-1 rounded-lg transition"
                                    >
                                      Book
                                    </button>
                                  </>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Court summary cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {activeCourts.map((court) => {
            const bookedSlots = courtAvailability[court._id] || [];
            const blockedCount = HOUR_SLOTS.filter((s) => isSlotBlocked(s, bookedSlots)).length;
            const info = SPORT_COLORS[court.sport] || {};
            return (
              <div key={court._id} className="bg-white rounded-2xl shadow-sm p-5 flex items-center gap-4">
                <span className="text-3xl">{info.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-gray-900 text-sm truncate">{court.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    <span className="text-red-500 font-semibold">{blockedCount}</span> booked ·{' '}
                    <span className="text-green-600 font-semibold">{HOUR_SLOTS.length - blockedCount}</span> available
                  </p>
                  <p className="text-xs text-gray-400 truncate">{court.location}</p>
                </div>
                <button
                  onClick={() => navigate(`/courts/${court._id}`)}
                  className="text-xs text-blue-600 hover:text-blue-800 font-medium whitespace-nowrap"
                >
                  View →
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default BookingCalendar;
