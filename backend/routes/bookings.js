const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Court = require('../models/Court');
const { protect } = require('../middleware/auth');
const { sendUserConfirmation, sendOwnerNotification } = require('../utils/email');

// GET /api/bookings/my - Get current user's bookings (protected)
router.get('/my', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('court', 'name sport location images price')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/bookings/dates?year=YYYY&month=MM - dates that have confirmed bookings
router.get('/dates', async (req, res) => {
  const { year, month } = req.query;
  if (!year || !month) return res.status(400).json({ message: 'year and month required' });
  const pad = (n) => String(n).padStart(2, '0');
  const start = `${year}-${pad(month)}-01`;
  const end = `${year}-${pad(month)}-31`;
  try {
    const bookings = await Booking.find({ date: { $gte: start, $lte: end }, status: 'confirmed' }).select('date -_id');
    const dates = [...new Set(bookings.map((b) => b.date))];
    res.json(dates);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/bookings/availability/:courtId?date=YYYY-MM-DD
// Returns list of already-booked time slots for a court on a given date
router.get('/availability/:courtId', async (req, res) => {
  const { date } = req.query;
  if (!date) {
    return res.status(400).json({ message: 'date query param is required (YYYY-MM-DD)' });
  }

  try {
    const bookings = await Booking.find({
      court: req.params.courtId,
      date,
      status: 'confirmed',
    }).select('timeSlot -_id');

    res.json(bookings.map((b) => b.timeSlot));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/bookings - Create a new booking (protected)
router.post('/', protect, async (req, res) => {
  const { courtId, date, timeSlot, paymentMethod, bookingId } = req.body;

  if (!courtId || !date || !timeSlot) {
    return res.status(400).json({ message: 'courtId, date, and timeSlot are required' });
  }

  try {
    const court = await Court.findById(courtId);
    if (!court) {
      return res.status(404).json({ message: 'Court not found' });
    }

    // Check for existing confirmed booking on same court + date + slot
    const conflict = await Booking.findOne({
      court: courtId,
      date,
      timeSlot,
      status: 'confirmed',
    });
    if (conflict) {
      return res.status(400).json({ message: 'This time slot is already booked. Please choose another.' });
    }

    // Calculate total price from duration (handle midnight: 23:00-00:00)
    const [startStr, endStr] = timeSlot.split('-');
    let endH = parseInt(endStr);
    if (endH === 0) endH = 24;
    const duration = endH - parseInt(startStr);
    const totalPrice = court.price * (duration > 0 ? duration : 1);

    const booking = await Booking.create({
      user: req.user._id,
      court: courtId,
      date,
      timeSlot,
      totalPrice,
      paymentMethod: paymentMethod || 'inperson',
      bookingId: bookingId || undefined,
    });

    await booking.populate('court', 'name sport location images price');
    res.status(201).json(booking);

    // Send confirmation emails (non-blocking — don't fail the booking if email fails)
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      const emailPayload = { booking, court, user: req.user };
      sendUserConfirmation(emailPayload).catch((err) =>
        console.error('User confirmation email failed:', err.message)
      );
      sendOwnerNotification(emailPayload).catch((err) =>
        console.error('Owner notification email failed:', err.message)
      );
    }
  } catch (error) {
    // Catch duplicate key error from MongoDB unique index as a safety net
    if (error.code === 11000) {
      return res.status(400).json({ message: 'This time slot is already booked. Please choose another.' });
    }
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/bookings/:id/cancel - Cancel a booking (protected, owner only)
router.put('/:id/cancel', protect, async (req, res) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({ message: 'Booking is already cancelled' });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
