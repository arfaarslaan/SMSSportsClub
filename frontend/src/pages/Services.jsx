import { Link } from 'react-router-dom';

const TIERS = [
  {
    name: 'Silver',
    icon: '🥈',
    price: '$49',
    period: '/month',
    tagline: 'Perfect for casual players getting started',
    accentColor: 'from-gray-400 to-gray-500',
    borderColor: 'border-gray-300',
    badgeColor: 'bg-gray-100 text-gray-700',
    btnClass: 'bg-gray-700 hover:bg-gray-800 text-white',
    facilities: [
      '⚾ Baseball diamond access (4 hrs/week)',
      '🏏 Indoor cricket pitch access (4 hrs/week)',
      '🏓 Pickleball court access (4 hrs/week)',
      '📅 Up to 3 booking slots per week',
      '👥 Group training sessions (2/month)',
      '🏟️ Access to all club events',
      '🎽 Standard equipment rental',
    ],
    notIncluded: [
      'Priority booking',
      'Advanced coaching',
      'Tournament access',
      'Locker facility',
      'One-on-one training',
    ],
  },
  {
    name: 'Gold',
    icon: '🥇',
    price: '$99',
    period: '/month',
    tagline: 'For committed players who want more',
    accentColor: 'from-yellow-400 to-yellow-600',
    borderColor: 'border-yellow-400',
    badgeColor: 'bg-yellow-100 text-yellow-800',
    btnClass: 'bg-yellow-500 hover:bg-yellow-600 text-white',
    popular: true,
    facilities: [
      '⚾ Extended baseball access (10 hrs/week)',
      '🏏 Indoor cricket pitch access (10 hrs/week)',
      '🏓 Extended pickleball access (10 hrs/week)',
      '📅 Up to 8 booking slots per week',
      '⚡ Priority booking (24 hrs early)',
      '🎓 Advanced coaching sessions (4/month)',
      '🏆 Tournament entry included',
      '🔐 Dedicated locker facility',
      '🎽 Discounted equipment rental (20% off)',
      '🏟️ Access to all club events',
    ],
    notIncluded: [
      'One-on-one personal training',
      'VIP tournament access',
      'Exclusive member events',
    ],
  },
  {
    name: 'Diamond',
    icon: '💎',
    price: '$199',
    period: '/month',
    tagline: 'The ultimate club experience — no compromises',
    accentColor: 'from-blue-500 to-indigo-700',
    borderColor: 'border-blue-500',
    badgeColor: 'bg-blue-100 text-blue-700',
    btnClass: 'bg-blue-600 hover:bg-blue-700 text-white',
    facilities: [
      '⚾ Unlimited baseball diamond access',
      '🏏 Unlimited indoor cricket pitch access',
      '🏓 Unlimited pickleball court access',
      '📅 Unlimited booking slots — highest priority',
      '🎓 Premium coaching (unlimited sessions)',
      '🧑‍🏫 One-on-one personal training (8/month)',
      '🏆 VIP tournament access + guest passes',
      '🔐 Premium personal locker',
      '🎽 Free equipment rental — all sports',
      '🎉 Exclusive Diamond member events',
      '📊 Personalised performance reports',
      '🥤 Complimentary sports nutrition consult',
    ],
    notIncluded: [],
  },
];

const COMPARISON_FEATURES = [
  { feature: 'Facility Access', silver: '4 hrs/week', gold: '10 hrs/week', diamond: 'Unlimited' },
  { feature: 'Weekly Booking Slots', silver: '3', gold: '8', diamond: 'Unlimited' },
  { feature: 'Group Training', silver: '2/month', gold: '4/month', diamond: 'Unlimited' },
  { feature: 'Priority Booking', silver: '—', gold: '24 hrs early', diamond: 'Highest priority' },
  { feature: 'Advanced Coaching', silver: '—', gold: '✓', diamond: '✓ Premium' },
  { feature: 'One-on-One Training', silver: '—', gold: '—', diamond: '8/month' },
  { feature: 'Tournament Access', silver: '—', gold: '✓', diamond: 'VIP + guests' },
  { feature: 'Locker Facility', silver: '—', gold: '✓', diamond: '✓ Premium' },
  { feature: 'Equipment Rental', silver: 'Standard rate', gold: '20% off', diamond: 'Free' },
  { feature: 'Exclusive Events', silver: '—', gold: '—', diamond: '✓' },
];

function TierCard({ tier }) {
  return (
    <div
      className={`relative bg-white rounded-2xl border-2 ${tier.borderColor} shadow-md hover:shadow-2xl transition-shadow flex flex-col overflow-hidden`}
    >
      {/* Popular badge */}
      {tier.popular && (
        <div className="absolute top-0 right-0 bg-yellow-500 text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl rounded-tr-xl tracking-wide">
          MOST POPULAR
        </div>
      )}
      {/* Tier accent header */}
      <div className={`bg-gradient-to-r ${tier.accentColor} p-6 text-white`}>
        <div className="text-4xl mb-2">{tier.icon}</div>
        <h3 className="text-2xl font-extrabold">{tier.name}</h3>
        <p className="text-white/80 text-sm mt-1">{tier.tagline}</p>
        <div className="mt-4 flex items-end gap-1">
          <span className="text-4xl font-extrabold">{tier.price}</span>
          <span className="text-white/80 pb-1">{tier.period}</span>
        </div>
      </div>

      {/* Features list */}
      <div className="p-6 flex-1 flex flex-col">
        <ul className="space-y-2.5 flex-1">
          {tier.facilities.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
              <span className="text-green-500 mt-0.5 flex-shrink-0">✓</span>
              {f}
            </li>
          ))}
          {tier.notIncluded.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-gray-400">
              <span className="flex-shrink-0 mt-0.5">✗</span>
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <Link
            to="/signup"
            className={`block text-center font-bold px-6 py-3 rounded-xl text-sm transition shadow-sm ${tier.btnClass}`}
          >
            Get {tier.name} Membership
          </Link>
          <p className="text-center text-gray-400 text-xs mt-2">No lock-in contract · Cancel anytime</p>
        </div>
      </div>
    </div>
  );
}

function Services() {
  return (
    <div>
      {/* ── Hero ──────────────────────────────────────────────────────────────── */}
      <section
        className="relative bg-cover bg-center min-h-[360px] flex items-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534158914592-062992fbe900?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-blue-950/80" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
          <p className="text-blue-300 font-semibold uppercase tracking-widest text-sm mb-3">Membership Plans</p>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight mb-5">
            Club <span className="text-blue-400">Services</span>
          </h1>
          <p className="text-blue-100 text-xl max-w-2xl">
            Choose the membership tier that fits your game. Every plan gives you access to our world-class
            Baseball, Cricket, and Pickleball facilities.
          </p>
        </div>
      </section>

      {/* ── Sports covered ────────────────────────────────────────────────────── */}
      <section className="bg-gray-50 py-10">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-center gap-8 text-center">
          {[
            { icon: '⚾', sport: 'Baseball', color: 'text-red-600' },
            { icon: '🏏', sport: 'Cricket', color: 'text-yellow-600' },
            { icon: '🏓', sport: 'Pickleball', color: 'text-green-600' },
          ].map(({ icon, sport, color }) => (
            <div key={sport} className="flex items-center gap-3">
              <span className="text-4xl">{icon}</span>
              <span className={`font-extrabold text-xl ${color}`}>{sport}</span>
            </div>
          ))}
          <div className="hidden sm:block w-px h-10 bg-gray-300" />
          <p className="text-gray-500 text-sm max-w-xs">All memberships cover all three sports — no hidden extras.</p>
        </div>
      </section>

      {/* ── Membership Tiers ──────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <p className="text-blue-600 font-semibold uppercase tracking-widest text-sm mb-2">Pick Your Plan</p>
          <h2 className="text-3xl font-extrabold text-gray-900">Membership Tiers</h2>
          <p className="text-gray-500 mt-2 max-w-lg mx-auto">
            From casual weekend play to elite training — there's a tier for every level.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {TIERS.map((tier) => (
            <TierCard key={tier.name} tier={tier} />
          ))}
        </div>
      </section>

      {/* ── Comparison Table ──────────────────────────────────────────────────── */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10">
            <p className="text-blue-600 font-semibold uppercase tracking-widest text-sm mb-2">Side by Side</p>
            <h2 className="text-3xl font-extrabold text-gray-900">Feature Comparison</h2>
          </div>
          <div className="overflow-x-auto rounded-2xl shadow-md">
            <table className="w-full bg-white text-sm">
              <thead>
                <tr className="bg-blue-900 text-white">
                  <th className="text-left px-6 py-4 font-semibold">Feature</th>
                  <th className="px-6 py-4 font-semibold text-center">🥈 Silver</th>
                  <th className="px-6 py-4 font-semibold text-center bg-yellow-500">🥇 Gold</th>
                  <th className="px-6 py-4 font-semibold text-center">💎 Diamond</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_FEATURES.map(({ feature, silver, gold, diamond }, i) => (
                  <tr key={feature} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-3 font-medium text-gray-700">{feature}</td>
                    <td className="px-6 py-3 text-center text-gray-500">{silver}</td>
                    <td className="px-6 py-3 text-center text-gray-700 font-medium bg-yellow-50">{gold}</td>
                    <td className="px-6 py-3 text-center text-blue-600 font-semibold">{diamond}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────────────────── */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-4">
          {[
            {
              q: 'Can I switch membership tiers?',
              a: 'Yes — you can upgrade or downgrade your tier at any time. Changes take effect at the start of the next billing cycle.',
            },
            {
              q: 'Is there a joining fee?',
              a: 'There is a one-time $25 registration fee for all new members. This covers your member card and initial facility induction.',
            },
            {
              q: 'Can I bring guests to the facilities?',
              a: 'Gold members can bring one guest per visit at a reduced day-pass rate. Diamond members receive complimentary guest passes each month.',
            },
            {
              q: 'How do I book a court or field?',
              a: 'Use our online Booking Calendar to view available slots and reserve your time. Gold and Diamond members get priority access windows.',
            },
            {
              q: 'Are coaching sessions included or extra?',
              a: 'Group coaching is included in all tiers. Advanced and one-on-one coaching is included in Gold and Diamond respectively. Silver members can add sessions at a member rate.',
            },
          ].map(({ q, a }) => (
            <div key={q} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <p className="font-bold text-gray-900 mb-2">Q: {q}</p>
              <p className="text-gray-600 text-sm">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────────── */}
      {/* <section className="bg-blue-900 text-white py-16 text-center">
        <h2 className="text-3xl font-extrabold mb-3">Start Playing Today</h2>
        <p className="text-blue-200 text-lg mb-8 max-w-md mx-auto">
          Create a free account and explore our courts before committing to a membership.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/signup"
            className="bg-white text-blue-900 hover:bg-blue-50 font-bold px-10 py-3 rounded-xl text-lg transition shadow-lg"
          >
            Create Free Account
          </Link>
          <Link
            to="/courts"
            className="bg-blue-700 hover:bg-blue-600 text-white font-bold px-10 py-3 rounded-xl text-lg transition border border-blue-500"
          >
            Browse Courts
          </Link>
        </div>
      </section> */}
    </div>
  );
}

export default Services;
