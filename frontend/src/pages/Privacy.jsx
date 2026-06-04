function Privacy() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Privacy Policy</h1>
      <p className="text-gray-400 text-sm mb-10">Last updated: January 1, 2026</p>

      {[
        {
          title: '1. Information We Collect',
          body: 'We collect information you provide directly, such as your name, email address, phone number, and payment details when you register or make a booking. We also collect usage data such as pages visited and actions taken on our platform to improve our services.',
        },
        {
          title: '2. How We Use Your Information',
          body: 'Your information is used to manage your account, process bookings and payments, send booking confirmations and reminders, and communicate club news and updates (only if you have opted in). We do not use your data for advertising purposes.',
        },
        {
          title: '3. Data Sharing',
          body: 'We do not sell, trade, or rent your personal information to third parties. We may share data with trusted service providers (e.g., payment processors) solely to operate our platform, under strict confidentiality agreements.',
        },
        {
          title: '4. Cookies',
          body: 'Our website uses cookies to maintain your session and improve your browsing experience. You can disable cookies in your browser settings, though some features may not function correctly without them.',
        },
        {
          title: '5. Data Security',
          body: 'We implement industry-standard security measures including HTTPS encryption and secure password storage to protect your data. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.',
        },
        {
          title: '6. Your Rights',
          body: 'You have the right to access, correct, or delete your personal data at any time. To exercise these rights, contact us at smssportsinc@gmail.com. We will respond to all requests within 30 days.',
        },
        {
          title: '7. Data Retention',
          body: 'We retain your personal data for as long as your account is active or as required by law. Upon account deletion, your data is removed from our systems within 30 days, except where retention is required by legal obligations.',
        },
        {
          title: '8. Contact',
          body: 'If you have any questions about this Privacy Policy, please contact our Data Protection team at smssportsinc@gmail.com or write to us at 49 Bethpage Rd, Hicksville New York, NY 11801, USA.',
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

export default Privacy;
