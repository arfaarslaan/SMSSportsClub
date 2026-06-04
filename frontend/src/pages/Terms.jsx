function Terms() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Terms & Conditions</h1>
      <p className="text-gray-400 text-sm mb-10">Last updated: January 1, 2026</p>

      {[
        {
          title: '1. Acceptance of Terms',
          body: 'By accessing or using the SMS Sports Complex platform, website, or facilities, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use our services.',
        },
        {
          title: '2. Membership & Bookings',
          body: 'All court bookings are subject to availability. Members must book in advance through the platform. Cancellations made less than 24 hours before the scheduled slot are non-refundable. SMS Sports Complex reserves the right to cancel or reschedule bookings due to maintenance, weather, or force majeure events.',
        },
        {
          title: '3. Code of Conduct',
          body: 'All members and guests are expected to behave respectfully toward staff, other members, and facilities. Any form of harassment, damage to property, or unsportsmanlike conduct may result in immediate suspension or permanent ban from the club.',
        },
        {
          title: '4. Liability',
          body: 'SMS Sports Complex is not liable for any personal injury, loss, or damage to personal property sustained during use of our facilities. Participation in sports activities carries inherent risks, and members acknowledge this upon registration.',
        },
        {
          title: '5. Payment & Fees',
          body: 'All membership fees and court booking charges are due at the time of purchase. Prices are subject to change with 30 days\' notice. Membership fees are non-refundable after the first 7 days of the billing cycle.',
        },
        {
          title: '6. Privacy',
          body: 'Your personal data is handled in accordance with our Privacy Policy. We do not sell or share your information with third parties without your explicit consent, except where required by law.',
        },
        {
          title: '7. Changes to Terms',
          body: 'SMS Sports Complex reserves the right to update these Terms at any time. Continued use of our services after changes are posted constitutes acceptance of the revised Terms.',
        },
        {
          title: '8. Contact',
          body: 'For questions regarding these Terms, please contact us at smssportsinc@gmail.com or call +1 (516) 852-8400.',
        },
      ].map(({ title, body }) => (
        <div key={title} className="mb-8">
          <h2 className="text-lg font-bold text-gray-900 mb-2">{title}</h2>
          <p className="text-gray-600 leading-relaxed text-sm">{body}</p>
        </div>
      ))}
    </div>
  );
}

export default Terms;
