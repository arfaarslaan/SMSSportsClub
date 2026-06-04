import { useState } from 'react';
import { Link } from 'react-router-dom';
import { NEWS, CATEGORIES, CATEGORY_COLORS, SPORT_ICON, UPCOMING } from '../data/newsData';

function CategoryBadge({ category }) {
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${CATEGORY_COLORS[category]}`}>
      {SPORT_ICON[category]} {category}
    </span>
  );
}

function News() {
  const [activeTab, setActiveTab] = useState('All');

  const featured = NEWS.find((n) => n.featured);
  const filtered = NEWS.filter((n) => !n.featured && (activeTab === 'All' || n.category === activeTab));

  return (
    <div>
      {/* ── Hero ──────────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[300px] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-110 blur-sm"
          style={{ backgroundImage: "url('/indoorCricket/indoorCricket5.png')" }}
        />
        <div className="absolute inset-0 bg-blue-950/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
          <p className="text-blue-300 font-semibold uppercase tracking-widest text-sm mb-3">Stay in the Loop</p>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight mb-4">
            News & <span className="text-blue-400">Updates</span>
          </h1>
          <p className="text-blue-100 text-xl max-w-xl">
            The latest from our Baseball, Cricket, and Pickleball programs — results, events, and club news.
          </p>
        </div>
      </section>

      {/* ── Featured News ─────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <p className="text-blue-600 font-semibold uppercase tracking-widest text-sm mb-4">Featured Story</p>
        {featured && (
          <Link
            to={featured.link || `/news/${featured.id}`}
            target={featured.link ? '_blank' : undefined}
            rel={featured.link ? 'noopener noreferrer' : undefined}
            className="rounded-2xl overflow-hidden shadow-xl group bg-white flex flex-col md:flex-row block"
          >
            <div className="md:w-1/2 h-64 md:h-auto overflow-hidden relative">
              <img
                src={featured.img}
                alt={featured.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
            </div>
            <div className="md:w-1/2 p-8 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <CategoryBadge category={featured.category} />
                <span className="text-gray-400 text-xs">{featured.date}</span>
                <span className="text-gray-400 text-xs">· {featured.readTime}</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-4 leading-tight">
                {featured.title}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">{featured.summary}</p>
              <span className="self-start bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-xl transition text-sm">
                Read Full Story →
              </span>
            </div>
          </Link>
        )}
      </section>

      {/* ── Category Tabs + News Grid ─────────────────────────────────────────── */}
      <section className="bg-gray-50 py-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <h2 className="text-2xl font-extrabold text-gray-900">Latest Updates</h2>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                    activeTab === cat
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white text-gray-600 hover:bg-blue-50 border border-gray-200'
                  }`}
                >
                  {cat !== 'All' && SPORT_ICON[cat] + ' '}
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <p className="text-gray-500 text-center py-12">No news in this category yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((article) => (
                <Link
                  key={article.id}
                  to={article.link || `/news/${article.id}`}
                  target={article.link ? '_blank' : undefined}
                  rel={article.link ? 'noopener noreferrer' : undefined}
                  className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden group block"
                >
                  <div className="h-44 overflow-hidden">
                    <img
                      src={article.img}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-3 flex-wrap">
                      <CategoryBadge category={article.category} />
                      <span className="text-gray-400 text-xs">{article.readTime}</span>
                      {article.source && (
                        <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                          via {article.source}
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold text-gray-900 text-base mb-2 line-clamp-2 leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-gray-500 text-sm line-clamp-2 mb-4">{article.summary}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-xs">{article.date}</span>
                      <span className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                        Read more →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Upcoming Events ───────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="mb-8">
          <p className="text-blue-600 font-semibold uppercase tracking-widest text-sm mb-2">What's Coming</p>
          <h2 className="text-2xl font-extrabold text-gray-900">Upcoming Events & Matches</h2>
        </div>
        <div className="space-y-4">
          {UPCOMING.map(({ date, event, sport }) => (
            <div
              key={event}
              className="bg-white rounded-xl shadow-sm border border-gray-100 flex items-center gap-5 px-6 py-4 hover:shadow-md transition-shadow"
            >
              <div className="text-center min-w-[56px]">
                <p className="text-blue-600 font-extrabold text-sm leading-none">{date.split(' ')[0]}</p>
                <p className="text-gray-500 text-xs">{date.split(' ')[1]}</p>
              </div>
              <div className="w-px h-10 bg-gray-200" />
              <div className="flex-1">
                <p className="font-semibold text-gray-800 text-sm">{event}</p>
              </div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full hidden sm:block ${CATEGORY_COLORS[sport] || 'bg-gray-100 text-gray-600'}`}>
                {SPORT_ICON[sport]} {sport}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default News;
