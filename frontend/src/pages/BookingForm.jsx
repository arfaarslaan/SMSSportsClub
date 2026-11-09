import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link, useSearchParams } from 'react-router-dom';
import api from '../api/axios';
import MOCK_COURTS from '../data/mockCourts';
import { getVenueDateString } from '../utils/timezone';

const COMING_SOON_SPORTS = new Set(['pickleball', 'minigolf']);

// Hours available for booking (17:00 – 00:00)
const HOURS = Array.from({ length: 8 }, (_, i) => {
  const h = i + 17;
  return h === 24 ? '00:00' : `${String(h).padStart(2, '0')}:00`;
});

function timeDiffHours(start, end) {
  const [sh] = start.split(':').map(Number);
  let [eh] = end.split(':').map(Number);
  if (eh === 0) eh = 24; // midnight
  return eh - sh;
}

function fmt12(t) {
  const [h] = t.split(':').map(Number);
  return `${String(h).padStart(2, '0')}:00`;
}

function generateBookingId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let id = 'SMS-';
  for (let i = 0; i < 6; i++) id += chars[Math.floor(Math.random() * chars.length)];
  return id;
}

function BookingForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [court, setCourt] = useState(null);
  const [isMockCourt, setIsMockCourt] = useState(false);
  const [date, setDate] = useState(searchParams.get('date') || '');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [bookedHours, setBookedHours] = useState(new Set());
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [bookingId] = useState(generateBookingId);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [cardDetails, setCardDetails] = useState({ name: '', number: '', expiry: '', cvv: '' });

  const today = getVenueDateString();

  const duration = startTime && endTime ? timeDiffHours(startTime, endTime) : 0;
  const totalPrice = court ? duration * court.price : 0;

  // Build set of booked start hours from returned slot strings e.g. "09:00-10:00"
  function parseBookedHours(slots) {
    const hours = new Set();
    slots.forEach((slot) => {
      const [s, e] = slot.split('-');
      const sh = parseInt(s);
      let eh = parseInt(e);
      if (eh === 0) eh = 24; // midnight
      for (let h = sh; h < eh; h++) hours.add(h);
    });
    return hours;
  }

  useEffect(() => {
    api.get(`/courts/${id}`)
      .then((res) => { setCourt(res.data); setIsMockCourt(false); })
      .catch(() => {
        const mock = MOCK_COURTS.find((c) => c._id === id);
        if (mock) { setCourt(mock); setIsMockCourt(true); }
        else navigate('/courts');
      });
  }, [id, navigate]);

  useEffect(() => {
    if (!date || isMockCourt) return;
    setAvailabilityLoading(true);
    setStartTime('');
    setEndTime('');
    api.get(`/bookings/availability/${id}?date=${date}`)
      .then((res) => setBookedHours(parseBookedHours(res.data)))
      .catch(console.error)
      .finally(() => setAvailabilityLoading(false));
  }, [date, id, isMockCourt]);

  // Check if a range has any booked hour
  function rangeHasConflict(start, end) {
    const sh = parseInt(start);
    const eh = parseInt(end);
    for (let h = sh; h < eh; h++) {
      if (bookedHours.has(h)) return true;
    }
    return false;
  }

  const availableEndTimes = startTime
    ? HOURS.filter((h) => {
        const hNum = parseInt(h);
        const startNum = parseInt(startTime);
        if (hNum <= startNum) return false;
        // End time valid only up to first booked hour after start
        for (let i = startNum + 1; i < hNum; i++) {
          if (bookedHours.has(i - 1) || bookedHours.has(i)) return false;
        }
        if (bookedHours.has(startNum)) return false;
        return !rangeHasConflict(startTime, h);
      })
    : [];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!startTime || !endTime) return setError('Please select a start and end time.');
    if (duration < 1) return setError('Minimum booking is 1 hour.');
    if (!paymentMethod) return setError('Please select a payment method.');
    if (paymentMethod === 'online') {
      if (!cardDetails.name || !cardDetails.number || !cardDetails.expiry || !cardDetails.cvv)
        return setError('Please fill in all card details.');
    }
    if (isMockCourt) { setSuccess(true); return; }
    setError('');
    setSubmitLoading(true);
    const timeSlot = `${startTime}-${endTime}`;
    try {
      await api.post('/bookings', { courtId: id, date, timeSlot, paymentMethod, bookingId });
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setSubmitLoading(false);
    }
  };

  // ── Coming soon ──────────────────────────────────────────────────────────
  if (court && COMING_SOON_SPORTS.has(court.sport)) {
    const sportLabel = court.sport.charAt(0).toUpperCase() + court.sport.slice(1);
    return (
      <div className="max-w-lg mx-auto px-6 py-24 text-center">
        <div className="text-7xl mb-4">🏓</div>
        <h2 className="text-2xl font-extrabold text-gray-900 mb-2">{sportLabel} — Coming Soon</h2>
        <p className="text-gray-500 mb-8">Bookings for {sportLabel} courts are not yet available.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/courts" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-lg transition">Browse Available Courts</Link>
          <Link to="/courts?sport=cricket" className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold px-6 py-2.5 rounded-lg transition">🏏 Cricket Courts</Link>
        </div>
      </div>
    );
  }

  // ── Success ──────────────────────────────────────────────────────────────
  if (success) {
    return (
      <div className="max-w-lg mx-auto px-6 py-16 text-center">
        <div className="text-7xl mb-4">🎉</div>
        <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Booking Confirmed!</h2>
        <p className="text-gray-500 mb-6">Your court has been reserved. See you on the field!</p>

        {/* Booking ID */}
        <div className="bg-blue-900 text-white rounded-2xl px-6 py-5 mb-6 inline-block w-full">
          <p className="text-blue-300 text-xs uppercase tracking-widest mb-1">Your Booking ID</p>
          <p className="text-3xl font-extrabold tracking-widest">{bookingId}</p>
          <p className="text-blue-300 text-xs mt-1">Keep this ID for your records</p>
        </div>

        {/* Booking details */}
        {court && (
          <div className="bg-gray-50 rounded-xl px-6 py-4 text-sm text-gray-600 mb-6 text-left space-y-2">
            <div className="flex justify-between"><span>Court</span><span className="font-semibold text-gray-900">{court.name}</span></div>
            <div className="flex justify-between"><span>Date</span><span className="font-semibold text-gray-900">{new Date(date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'long', day: 'numeric' })}</span></div>
            <div className="flex justify-between"><span>Time</span><span className="font-semibold text-gray-900">{fmt12(startTime)} – {fmt12(endTime)}</span></div>
            <div className="flex justify-between"><span>Duration</span><span className="font-semibold text-gray-900">{duration} hr{duration > 1 ? 's' : ''}</span></div>
            <div className="flex justify-between border-t pt-2 mt-1"><span className="font-semibold">Total</span><span className="font-extrabold text-blue-600">${totalPrice}</span></div>
          </div>
        )}

        {/* Payment instructions */}
        {paymentMethod === 'online' && (
          <div className="bg-green-50 border border-green-200 rounded-xl px-5 py-4 text-sm text-green-800 mb-6 flex items-start gap-3 text-left">
            <span className="text-xl">✅</span>
            <p>Payment of <strong>${totalPrice}</strong> processed successfully via card.</p>
          </div>
        )}
        {paymentMethod === 'inperson' && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 text-sm text-amber-800 mb-6 text-left">
            <p className="font-bold mb-1">💵 Pay In Person</p>
            <p>Please bring <strong>${totalPrice}</strong> in cash or a card to the venue. Quote your Booking ID <strong>{bookingId}</strong> at the front desk.</p>
          </div>
        )}
        {paymentMethod === 'zelle' && (
          <div className="bg-purple-50 border border-purple-200 rounded-xl px-5 py-4 text-sm text-purple-800 mb-6 text-left">
            <p className="font-bold mb-2">📱 Pay via Zelle</p>
            <p className="mb-1">Send <strong>${totalPrice}</strong> to:</p>
            <p className="font-mono bg-purple-100 px-3 py-2 rounded-lg text-purple-900 font-bold mb-2">payments@smssportscomplex.com</p>
            <p>Use <strong>{bookingId}</strong> as the Zelle payment note so we can match your booking.</p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button onClick={() => navigate('/my-bookings')} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-lg transition">View My Bookings</button>
          <button onClick={() => navigate('/courts')} className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold px-6 py-2.5 rounded-lg transition">Browse More Courts</button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="mb-8">
        <Link to={`/courts/${id}`} className="text-sm text-blue-600 hover:underline mb-3 inline-block">← Back to court</Link>
        <h1 className="text-2xl font-extrabold text-gray-900">Book a Court</h1>
        {court && (
          <p className="text-gray-500 mt-1">
            {court.name} · <span className="text-blue-600 font-semibold">${court.price}/hr</span>
          </p>
        )}
        {isMockCourt && (
          <p className="text-xs text-amber-600 mt-2 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 inline-block">
            Demo mode — booking will be simulated (backend offline)
          </p>
        )}
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3 mb-6">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">

        {/* ── Step 1: Date ─────────────────────────────────────────────────── */}
        <div>
          <h2 className="text-base font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <span className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">1</span>
            Select a Date
          </h2>
          <input
            type="date"
            min={today}
            value={date}
            onChange={(e) => { setDate(e.target.value); setStartTime(''); setEndTime(''); }}
            required
            className="border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* ── Step 2: Time Range ───────────────────────────────────────────── */}
        {date && (
          <div>
            <h2 className="text-base font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <span className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">2</span>
              Select Time
            </h2>

            {availabilityLoading ? (
              <div className="flex items-center gap-2 text-gray-400 text-sm py-4">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500" />
                Checking availability...
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                {/* Start time */}
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5 font-medium">Start Time</label>
                  <select
                    value={startTime}
                    onChange={(e) => { setStartTime(e.target.value); setEndTime(''); }}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    <option value="">-- Select --</option>
                    {HOURS.slice(0, -1).map((h) => {
                      const hNum = parseInt(h);
                      const isBooked = bookedHours.has(hNum);
                      return (
                        <option key={h} value={h} disabled={isBooked}>
                          {fmt12(h)}{isBooked ? ' (Booked)' : ''}
                        </option>
                      );
                    })}
                  </select>
                </div>

                {/* End time */}
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5 font-medium">End Time</label>
                  <select
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    disabled={!startTime}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white disabled:bg-gray-50 disabled:text-gray-400"
                  >
                    <option value="">-- Select --</option>
                    {availableEndTimes.map((h) => (
                      <option key={h} value={h}>{fmt12(h)}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Duration pill */}
            {startTime && endTime && duration > 0 && (
              <div className="mt-3 inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 text-sm font-medium px-4 py-1.5 rounded-full">
                <span>⏱</span>
                {fmt12(startTime)} – {fmt12(endTime)} · {duration} hr{duration > 1 ? 's' : ''}
              </div>
            )}
          </div>
        )}

        {/* ── Step 3: Booking Summary ──────────────────────────────────────── */}
        {startTime && endTime && duration > 0 && court && (
          <div>
            <h2 className="text-base font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <span className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
              Booking Summary
            </h2>
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 space-y-2 text-sm text-gray-600">
              <div className="flex justify-between"><span>Court</span><span className="font-semibold text-gray-900">{court.name}</span></div>
              <div className="flex justify-between"><span>Sport</span><span className="font-semibold text-gray-900 capitalize">{court.sport}</span></div>
              <div className="flex justify-between">
                <span>Date</span>
                <span className="font-semibold text-gray-900">
                  {new Date(date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
              </div>
              <div className="flex justify-between"><span>Time</span><span className="font-semibold text-gray-900">{fmt12(startTime)} – {fmt12(endTime)}</span></div>
              <div className="flex justify-between"><span>Duration</span><span className="font-semibold text-gray-900">{duration} hr{duration > 1 ? 's' : ''}</span></div>
              <div className="flex justify-between"><span>Rate</span><span className="text-gray-700">${court.price}/hr × {duration} hr{duration > 1 ? 's' : ''}</span></div>
              <div className="flex justify-between border-t border-blue-200 pt-3 mt-2">
                <span className="font-semibold text-gray-800">Total Due</span>
                <span className="font-extrabold text-blue-600 text-lg">${totalPrice}</span>
              </div>
            </div>
          </div>
        )}

        {/* ── Step 4: Payment Method ───────────────────────────────────────── */}
        {startTime && endTime && duration > 0 && court && (
          <div>
            <h2 className="text-base font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <span className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">4</span>
              Payment Method
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
              {[
                { key: 'online', icon: '💳', label: 'Pay Online', sub: 'Credit / Debit card' },
                { key: 'inperson', icon: '💵', label: 'Pay In Person', sub: 'Cash or card at venue' },
                { key: 'zelle', icon: '📱', label: 'Pay via Zelle', sub: 'Send payment digitally' },
              ].map(({ key, icon, label, sub }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPaymentMethod(key)}
                  className={`flex items-center gap-3 border-2 rounded-2xl px-4 py-3.5 transition text-left ${
                    paymentMethod === key ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-blue-300 bg-white'
                  }`}
                >
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-lg flex-shrink-0 ${paymentMethod === key ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>
                    {icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 text-sm">{label}</p>
                    <p className="text-xs text-gray-500">{sub}</p>
                  </div>
                  {paymentMethod === key && <span className="text-blue-600 font-bold">✓</span>}
                </button>
              ))}
            </div>

            {/* Card form */}
            {paymentMethod === 'online' && (
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-4">
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Card Details</p>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Name on Card</label>
                  <input type="text" placeholder="John Smith" value={cardDetails.name}
                    onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Card Number</label>
                  <input type="text" placeholder="1234 5678 9012 3456" maxLength={19} value={cardDetails.number}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, '').slice(0, 16);
                      setCardDetails({ ...cardDetails, number: val.replace(/(.{4})/g, '$1 ').trim() });
                    }}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Expiry Date</label>
                    <input type="text" placeholder="MM/YY" maxLength={5} value={cardDetails.expiry}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, '').slice(0, 4);
                        setCardDetails({ ...cardDetails, expiry: val.length > 2 ? `${val.slice(0, 2)}/${val.slice(2)}` : val });
                      }}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono" />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">CVV</label>
                    <input type="password" placeholder="•••" maxLength={4} value={cardDetails.cvv}
                      onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono" />
                  </div>
                </div>
                <p className="text-xs text-gray-400 flex items-center gap-1">🔒 Your card details are encrypted and secure</p>
              </div>
            )}

            {paymentMethod === 'inperson' && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 text-sm text-amber-800 flex items-start gap-3">
                <span className="text-xl">💵</span>
                <p>Please bring <strong>${totalPrice}</strong> in cash or a payment card to the venue. Your slot is reserved immediately — quote your Booking ID at the front desk.</p>
              </div>
            )}

            {paymentMethod === 'zelle' && (
              <div className="bg-purple-50 border border-purple-200 rounded-xl px-5 py-4 text-sm text-purple-800">
                <p className="font-bold mb-2">📱 Zelle Payment Instructions</p>
                <p className="mb-1">Send <strong>${totalPrice}</strong> via Zelle to:</p>
                <p className="font-mono bg-purple-100 px-3 py-2 rounded-lg font-bold mb-2 text-purple-900">smssportsinc@gmail.com</p>
                <p className="text-xs">Include your Booking ID in the Zelle note — we&apos;ll confirm your booking once payment is received.</p>
              </div>
            )}
          </div>
        )}

        <button
          type="submit"
          disabled={!startTime || !endTime || duration < 1 || !paymentMethod || submitLoading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition text-base"
        >
          {submitLoading
            ? 'Confirming your booking...'
            : paymentMethod === 'online'
            ? `Pay $${totalPrice} & Confirm Booking`
            : paymentMethod === 'inperson'
            ? `Reserve & Pay $${totalPrice} at Venue`
            : paymentMethod === 'zelle'
            ? `Reserve & Pay $${totalPrice} via Zelle`
            : 'Confirm Booking'}
        </button>
      </form>
    </div>
  );
}

export default BookingForm;
