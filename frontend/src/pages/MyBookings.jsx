import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const SPORT_ICONS = { baseball: '⚾', pickleball: '🏓', cricket: '🏏' };

const STATUS_STYLES = {
  confirmed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-600',
};

function formatTimeSlot(slot) {
  const [start, end] = slot.split('-');
  return `${start} – ${end}`;
}

function formatDate(dateStr) {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);
  const [filter, setFilter] = useState('all'); // 'all' | 'confirmed' | 'cancelled'

  useEffect(() => {
    api
      .get('/bookings/my')
      .then((res) => setBookings(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleCancel = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    setCancellingId(bookingId);
    try {
      await api.put(`/bookings/${bookingId}/cancel`);
      setBookings((prev) =>
        prev.map((b) => (b._id === bookingId ? { ...b, status: 'cancelled' } : b))
      );
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to cancel. Please try again.');
    } finally {
      setCancellingId(null);
    }
  };

  const filtered = filter === 'all' ? bookings : bookings.filter((b) => b.status === filter);

  const counts = {
    all: bookings.length,
    confirmed: bookings.filter((b) => b.status === 'confirmed').length,
    cancelled: bookings.filter((b) => b.status === 'cancelled').length,
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900">My Bookings</h1>
        <p className="text-gray-500 mt-1">Manage and track all your court reservations</p>
      </div>

      {/* Filter tabs */}
      {bookings.length > 0 && (
        <div className="flex gap-3 mb-6">
          {['all', 'confirmed', 'cancelled'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition ${
                filter === f
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
              <span
                className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${
                  filter === f ? 'bg-blue-500' : 'bg-gray-100 text-gray-500'
                }`}
              >
                {counts[f]}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Empty state */}
      {bookings.length === 0 && (
        <div className="text-center py-24">
          <p className="text-7xl mb-4">📋</p>
          <p className="text-xl font-semibold text-gray-700 mb-2">No bookings yet</p>
          <p className="text-gray-400 mb-8">Find a court and make your first reservation!</p>
          <Link
            to="/courts"
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-xl transition"
          >
            Browse Courts
          </Link>
        </div>
      )}

      {/* Filtered empty state */}
      {bookings.length > 0 && filtered.length === 0 && (
        <p className="text-center text-gray-400 py-10">No {filter} bookings.</p>
      )}

      {/* Booking cards */}
      <div className="space-y-4">
        {filtered.map((booking) => {
          const courtName = booking.court?.name || 'Court Unavailable';
          const courtSport = booking.court?.sport;
          const courtLocation = booking.court?.location || 'Location unavailable';
          const courtImage = booking.court?.images?.[0];
          const sportIcon = SPORT_ICONS[courtSport] || '🏟️';

          return (
          <div
            key={booking._id}
            className={`bg-white rounded-2xl shadow-sm border p-5 flex flex-col sm:flex-row gap-5 items-start transition ${
              booking.status === 'cancelled' ? 'opacity-60' : ''
            }`}
          >
            {/* Court thumbnail */}
            <img
              src={courtImage || 'https://placehold.co/200x150?text=Court'}
              alt={courtName}
              className="w-full sm:w-28 h-24 object-cover rounded-xl flex-shrink-0"
              onError={(e) => { e.target.src = 'https://placehold.co/200x150?text=Court'; }}
            />

            {/* Details */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{sportIcon}</span>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg leading-tight">{courtName}</h3>
                    {courtSport && (
                      <span className="text-xs text-gray-500 capitalize">{courtSport}</span>
                    )}
                  </div>
                </div>
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${STATUS_STYLES[booking.status]}`}
                >
                  {booking.status}
                </span>
              </div>

              <p className="text-gray-400 text-xs mb-3 flex items-center gap-1">
                <span>📍</span>
                <span>{courtLocation}</span>
              </p>

              <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-gray-600 mb-3">
                <span className="flex items-center gap-1">
                  <span>📅</span>
                  <span>{formatDate(booking.date)}</span>
                </span>
                <span className="flex items-center gap-1">
                  <span>🕐</span>
                  <span>{formatTimeSlot(booking.timeSlot)}</span>
                </span>
                <span className="flex items-center gap-1 font-semibold text-blue-600">
                  <span>💰</span>
                  <span>${booking.totalPrice}</span>
                </span>
              </div>

              {/* Booking ID + payment method */}
              <div className="flex flex-wrap items-center gap-2">
                {booking.bookingId && (
                  <span className="inline-flex items-center gap-1.5 bg-blue-900 text-white text-xs font-bold px-3 py-1 rounded-full tracking-wider">
                    🎫 {booking.bookingId}
                  </span>
                )}
                {booking.paymentMethod && (
                  <span className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full ${
                    booking.paymentMethod === 'online'
                      ? 'bg-green-100 text-green-700'
                      : booking.paymentMethod === 'zelle'
                      ? 'bg-purple-100 text-purple-700'
                      : 'bg-amber-100 text-amber-700'
                  }`}>
                    {booking.paymentMethod === 'online' ? '💳' : booking.paymentMethod === 'zelle' ? '📱' : '💵'}
                    {booking.paymentMethod === 'online' ? 'Paid Online' : booking.paymentMethod === 'zelle' ? 'Pay via Zelle' : 'Pay In Person'}
                  </span>
                )}
              </div>
            </div>

            {/* Cancel button */}
            {booking.status === 'confirmed' && (
              <button
                onClick={() => handleCancel(booking._id)}
                disabled={cancellingId === booking._id}
                className="flex-shrink-0 border border-red-200 text-red-500 hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed px-4 py-2 rounded-lg text-sm font-medium transition"
              >
                {cancellingId === booking._id ? 'Cancelling...' : 'Cancel'}
              </button>
            )}
          </div>
        );
        })}
      </div>

      {/* Bottom CTA */}
      {bookings.length > 0 && (
        <div className="text-center mt-10">
          <Link
            to="/courts"
            className="inline-block text-blue-600 hover:text-blue-800 font-medium text-sm border border-blue-200 hover:border-blue-400 px-6 py-2.5 rounded-xl transition"
          >
            + Book Another Court
          </Link>
        </div>
      )}
    </div>
  );
}

export default MyBookings;
