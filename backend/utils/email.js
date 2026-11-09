const nodemailer = require('nodemailer');

const OWNER_EMAIL = 'sportsandmoreny1@gmail.com';

function createTransporter() {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
}

function formatTime(slot) {
  const [start, end] = slot.split('-');
  const fmt = (t) => {
    const [h] = t.split(':').map(Number);
    if (h === 0) return '12:00 AM';
    if (h < 12) return `${h}:00 AM`;
    if (h === 12) return '12:00 PM';
    return `${h - 12}:00 PM`;
  };
  return `${fmt(start)} – ${fmt(end === '00:00' ? '24:00' : end)}`;
}

function formatDate(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });
}

function paymentLabel(method) {
  if (method === 'online') return 'Paid Online (Card)';
  if (method === 'zelle') return 'Pay via Zelle';
  return 'Pay In Person';
}

function bookingTable(booking, court) {
  return `
    <table style="width:100%;border-collapse:collapse;margin:20px 0;font-size:14px;">
      <tr style="background:#f0f7ff;">
        <td style="padding:10px 14px;font-weight:600;color:#1e3a5f;width:40%;">Booking ID</td>
        <td style="padding:10px 14px;color:#111;">${booking.bookingId}</td>
      </tr>
      <tr>
        <td style="padding:10px 14px;font-weight:600;color:#1e3a5f;">Court</td>
        <td style="padding:10px 14px;color:#111;">${court.name}</td>
      </tr>
      <tr style="background:#f0f7ff;">
        <td style="padding:10px 14px;font-weight:600;color:#1e3a5f;">Sport</td>
        <td style="padding:10px 14px;color:#111;text-transform:capitalize;">${court.sport}</td>
      </tr>
      <tr>
        <td style="padding:10px 14px;font-weight:600;color:#1e3a5f;">Location</td>
        <td style="padding:10px 14px;color:#111;">${court.location}</td>
      </tr>
      <tr style="background:#f0f7ff;">
        <td style="padding:10px 14px;font-weight:600;color:#1e3a5f;">Date</td>
        <td style="padding:10px 14px;color:#111;">${formatDate(booking.date)}</td>
      </tr>
      <tr>
        <td style="padding:10px 14px;font-weight:600;color:#1e3a5f;">Time Slot</td>
        <td style="padding:10px 14px;color:#111;">${formatTime(booking.timeSlot)}</td>
      </tr>
      <tr style="background:#f0f7ff;">
        <td style="padding:10px 14px;font-weight:600;color:#1e3a5f;">Total Price</td>
        <td style="padding:10px 14px;color:#111;font-weight:700;">$${booking.totalPrice}</td>
      </tr>
      <tr>
        <td style="padding:10px 14px;font-weight:600;color:#1e3a5f;">Payment</td>
        <td style="padding:10px 14px;color:#111;">${paymentLabel(booking.paymentMethod)}</td>
      </tr>
    </table>
  `;
}

async function sendUserConfirmation({ booking, court, user }) {
  const transporter = createTransporter();
  await transporter.sendMail({
    from: `"SMS Sports Complex" <${process.env.EMAIL_USER}>`,
    to: user.email,
    subject: `Booking Confirmed – ${booking.bookingId}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
        <div style="background:#1e3a8a;padding:24px 32px;">
          <h1 style="color:#fff;margin:0;font-size:22px;">Booking Confirmed!</h1>
          <p style="color:#bfdbfe;margin:6px 0 0;font-size:14px;">SMS Sports Complex</p>
        </div>
        <div style="padding:28px 32px;">
          <p style="font-size:15px;color:#374151;">Hi <strong>${user.name}</strong>,</p>
          <p style="font-size:14px;color:#6b7280;margin-bottom:4px;">
            Your booking has been confirmed. Here are your reservation details:
          </p>
          ${bookingTable(booking, court)}
          <p style="font-size:13px;color:#9ca3af;margin-top:24px;">
            If you need to cancel or have any questions, please contact us at
            <a href="mailto:smssportsinc@gmail.com" style="color:#2563eb;">smssportsinc@gmail.com</a>
            or call <a href="tel:+15168528400" style="color:#2563eb;">+1 (516) 852-8400</a>.
          </p>
          <p style="font-size:13px;color:#9ca3af;">
            49 Bethpage Rd, Hicksville, New York, NY 11801
          </p>
        </div>
        <div style="background:#f8fafc;padding:16px 32px;border-top:1px solid #e2e8f0;">
          <p style="font-size:12px;color:#9ca3af;margin:0;">© SMS Sports Complex. All rights reserved.</p>
        </div>
      </div>
    `,
  });
}

async function sendOwnerNotification({ booking, court, user }) {
  const transporter = createTransporter();
  await transporter.sendMail({
    from: `"SMS Booking System" <${process.env.EMAIL_USER}>`,
    to: OWNER_EMAIL,
    subject: `New Booking – ${booking.bookingId} | ${court.name}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
        <div style="background:#1e3a8a;padding:24px 32px;">
          <h1 style="color:#fff;margin:0;font-size:22px;">New Booking Received</h1>
          <p style="color:#bfdbfe;margin:6px 0 0;font-size:14px;">SMS Sports Complex – Admin Alert</p>
        </div>
        <div style="padding:28px 32px;">
          <p style="font-size:15px;color:#374151;">A new booking has been made:</p>
          <table style="width:100%;border-collapse:collapse;margin:16px 0 24px;font-size:14px;background:#fff8f0;border-radius:8px;overflow:hidden;">
            <tr>
              <td style="padding:10px 14px;font-weight:600;color:#92400e;width:40%;">Customer Name</td>
              <td style="padding:10px 14px;color:#111;">${user.name}</td>
            </tr>
            <tr style="background:#fef3c7;">
              <td style="padding:10px 14px;font-weight:600;color:#92400e;">Customer Email</td>
              <td style="padding:10px 14px;"><a href="mailto:${user.email}" style="color:#2563eb;">${user.email}</a></td>
            </tr>
          </table>
          ${bookingTable(booking, court)}
        </div>
        <div style="background:#f8fafc;padding:16px 32px;border-top:1px solid #e2e8f0;">
          <p style="font-size:12px;color:#9ca3af;margin:0;">SMS Sports Complex Booking System</p>
        </div>
      </div>
    `,
  });
}

module.exports = { sendUserConfirmation, sendOwnerNotification };
