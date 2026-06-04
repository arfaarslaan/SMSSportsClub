const TEAM = [
  {
    name: 'Ajith Bhaskar',
    role: 'CEO',
    bio: 'Leads the company with a passion for sports, innovation, and customer satisfaction. With a focus on quality, community, and growth, Ajith is dedicated to making SMS Sports Complex a trusted name for sports lovers and lifestyle enthusiasts.',
    img: '/team/ceo.png',
  },
  {
    name: 'Sheikh Muhammad Sarosh',
    role: 'President',
    bio: 'President of SMS Sports Complex, brings strong leadership, passion, and dedication to the company. They are committed to supporting the growth of SMS Sports Complex while delivering quality, value, and a great experience for sports and lifestyle customers.',
    img: '/team/president.jpg',
  },
  {
    name: 'Tony',
    role: 'COO',
    bio: 'Tony, Chief Operating Officer of SMS Sports Complex, leads daily operations with a focus on efficiency, teamwork, and customer satisfaction. They are dedicated to helping SMS Sports Complex grow while maintaining quality and a smooth experience for sports and lifestyle customers.',
    img: '/team/coo.jpg',
  }
];

const VALUES = [
  { icon: '🏅', title: 'Excellence', desc: 'We hold ourselves and our athletes to the highest standards on and off the field.' },
  { icon: '🤝', title: 'Community', desc: 'Sport brings people together. We nurture a welcoming, inclusive environment for all.' },
  { icon: '📈', title: 'Development', desc: 'From first-timers to seasoned competitors, we invest in continuous growth at every level.' },
  { icon: '⚡', title: 'Passion', desc: 'We love the game. That energy flows into every event, session, and facility we run.' },
];

function About() {
  return (
    <div>
      {/* ── Our Story ─────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-blue-600 font-semibold uppercase tracking-widest text-2xl mb-2">Our Story</p>
          <p className="text-blac font-semibold uppercase tracking-widest text-sm mb-3">Who We Are</p>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-5">Built by Athletes, <br />For Athletes</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            SMS Sports Complex was founded in 2022 by a group of passionate local athletes who wanted more than
            just a place to play — they wanted a true sporting home. Starting with a single cricket pitch
            and a dream, we've grown into one of the region's most respected multi-sport complex.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Today our arena features fully enclosed indoor cricket pitches with synthetic turf and climate control, professional-grade baseball diamonds, and both indoor and outdoor pickleball courts. Our certified coaches, structured leagues, and
            member-first culture make us the first choice for athletes of all ages and skill levels.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Whether you're picking up a bat for the first time or preparing for a national tournament,
            SMS Sports Complex is your arena.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img src="baseball/baseball2.jpg" alt="Baseball" className="rounded-2xl object-cover h-48 w-full shadow-md" />
          <img src="https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600&q=80" alt="Pickleball" className="rounded-2xl object-cover h-48 w-full shadow-md" />
          <img src="/indoorCricket/indoorCricket8.png" alt="Cricket" className="rounded-2xl object-cover h-48 w-full shadow-md col-span-2" />
        </div>
      </section>

      {/* ── Mission / Vision ──────────────────────────────────────────────────── */}
      <section className="bg-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-white/10 rounded-2xl p-8">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-2xl font-extrabold mb-3">Our Mission</h3>
            <p className="text-blue-100 leading-relaxed">
              To provide every athlete — recreational or elite — with the facilities, coaching, and community
              they need to thrive in Cricket, Baseball, and Pickleball. We believe sport changes lives, and
              we're here to make that change accessible to all.
            </p>
          </div>
          <div className="bg-white/10 rounded-2xl p-8">
            <div className="text-4xl mb-4">🔭</div>
            <h3 className="text-2xl font-extrabold mb-3">Our Vision</h3>
            <p className="text-blue-100 leading-relaxed">
              To be the region's leading sports complex, recognised for sporting excellence, community impact,
              and innovative programming across Cricket, Baseball, and Pickleball — inspiring the next
              generation of champions on and off the field.
            </p>
          </div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────────────────────────── */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              ['2022', 'Founded'],
              ['3+', 'Sports Offered'],
              ['6+', 'World-Class Facilities'],
              ['1,200+', 'Active Members'],
            ].map(([val, label]) => (
              <div key={label} className="bg-white rounded-2xl p-6 shadow-sm">
                <p className="text-4xl font-extrabold text-blue-600">{val}</p>
                <p className="text-gray-500 text-sm mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Values ────────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <p className="text-blue-600 font-semibold uppercase tracking-widest text-sm mb-2">What We Stand For</p>
          <h2 className="text-3xl font-extrabold text-gray-900">Our Core Values</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {VALUES.map(({ icon, title, desc }) => (
            <div key={title} className="bg-white rounded-2xl shadow-sm p-6 text-center hover:shadow-md transition-shadow">
              <div className="text-5xl mb-4">{icon}</div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">{title}</h3>
              <p className="text-gray-500 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Sports Focus ──────────────────────────────────────────────────────── */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <p className="text-blue-600 font-semibold uppercase tracking-widest text-sm mb-2">What We Offer</p>
            <h2 className="text-3xl font-extrabold text-gray-900">Our Four Sports</h2>
            <p className="text-gray-500 mt-2">Training, facilities, leagues, and tournaments — all under one roof</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                sport: 'Cricket',
                icon: '🏏',
                color: 'bg-yellow-500',
                img: '/indoorCricket/indoorCricket7.jpeg',
                features: ['Fully enclosed indoor cricket pitches', 'Climate-controlled year-round play', 'Synthetic turf & bowling machines', 'Spinning & fast-pitch coaching', 'Weekend competitive leagues'],
              },
              {
                sport: 'Baseball',
                icon: '⚾',
                color: 'bg-red-600',
                img: 'baseball/baseball1.jpg',
                features: ['Professional clay infield diamonds', 'Covered batting cages', 'Night-lit fields', 'Youth & adult leagues', 'Pitching coaching clinics'],
              },
              {
                sport: 'Pickleball',
                icon: '🏓',
                color: 'bg-green-600',
                img: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600&q=80',
                comingSoon: true,
                features: ['12 indoor & outdoor courts', 'Equipment rental on-site', 'Beginner crash courses', 'Open-play sessions', 'Competitive ladder leagues'],
              },
              {
                sport: 'Mini Golf',
                icon: '⛳',
                color: 'bg-emerald-600',
                img: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=600&q=80',
                comingSoon: true,
                features: ['Fun multi-hole indoor course', 'Suitable for all ages', 'Private bookings available', 'Birthday & event packages', 'Competitive scoring system'],
              },
            ].map(({ sport, icon, color, img, features, comingSoon }) => (
              <div key={sport} className={`bg-white rounded-2xl overflow-hidden shadow-md transition-shadow relative ${comingSoon ? 'opacity-80' : 'hover:shadow-xl'}`}>
                <div className="relative h-44">
                  <img src={img} alt={sport} className={`w-full h-full object-cover ${comingSoon ? 'grayscale' : ''}`} />
                  <div className="absolute inset-0 bg-black/40" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <span className={`${color} text-white text-sm font-bold px-3 py-1 rounded-full`}>
                      {icon} {sport}
                    </span>
                  </div>
                  {comingSoon && (
                    <span className="absolute top-3 right-3 bg-amber-400 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow">
                      Coming Soon
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <ul className="space-y-2">
                    {features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                        <span className={`mt-0.5 ${comingSoon ? 'text-gray-300' : 'text-blue-500'}`}>✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Management Team ───────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <p className="text-blue-600 font-semibold uppercase tracking-widest text-sm mb-2">Leadership</p>
          <h2 className="text-3xl font-extrabold text-gray-900">Meet the Management Team</h2>
          <p className="text-gray-500 mt-2 max-w-xl mx-auto">
            Experienced athletes and administrators united by a love of sport and a commitment to our members.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEAM.map(({ name, role, bio, img }) => (
            <div
              key={name}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow overflow-hidden"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={img}
                  alt={name}
                  className="w-full h-full object-cover object-top"
                  onError={(e) => { e.target.src = `https://placehold.co/400x500?text=${name.split(' ')[0]}`; }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900">{name}</h3>
                <p className="text-blue-600 text-sm font-semibold mb-3">{role}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────────── */}
      {/* <section className="bg-blue-900 text-white py-16 text-center">
        <h2 className="text-3xl font-extrabold mb-3">Ready to Join Our Club?</h2>
        <p className="text-blue-200 text-lg mb-8 max-w-md mx-auto">
          Explore membership tiers and find the plan that's right for you.
        </p>
        <a
          href="/services"
          className="inline-block bg-white text-blue-900 hover:bg-blue-50 font-bold px-10 py-3 rounded-xl text-lg transition shadow-lg"
        >
          View Memberships
        </a>
      </section> */}
    </div>
  );
}

export default About;
