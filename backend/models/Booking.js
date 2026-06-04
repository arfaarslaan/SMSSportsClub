const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    court: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Court',
      required: true,
    },
    date: {
      type: String,  // stored as YYYY-MM-DD string for easy querying
      required: [true, 'Booking date is required'],
    },
    timeSlot: {
      type: String,  // stored as "HH:MM-HH:MM" e.g. "09:00-10:00"
      required: [true, 'Time slot is required'],
    },
    totalPrice: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['confirmed', 'cancelled'],
      default: 'confirmed',
    },
    bookingId: {
      type: String,
      unique: true,
      sparse: true,
    },
    paymentMethod: {
      type: String,
      enum: ['online', 'inperson', 'zelle'],
      default: 'inperson',
    },
  },
  { timestamps: true }
);

// Compound unique index to prevent double-bookings for same court + date + time
bookingSchema.index(
  { court: 1, date: 1, timeSlot: 1 },
  {
    unique: true,
    partialFilterExpression: { status: 'confirmed' },
  }
);

module.exports = mongoose.model('Booking', bookingSchema);
