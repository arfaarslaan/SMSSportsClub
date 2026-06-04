import { useParams, Link, useNavigate } from 'react-router-dom';
import { NEWS, CATEGORY_COLORS, SPORT_ICON } from '../data/newsData';

function CategoryBadge({ category }) {
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${CATEGORY_COLORS[category]}`}>
      {SPORT_ICON[category]} {category}
    </span>
  );
}

function NewsDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const article = NEWS.find((n) => n.id === Number(id));

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <p className="text-5xl mb-4">📰</p>
        <h2 className="text-2xl font-extrabold text-gray-900 mb-3">Article not found</h2>
        <Link to="/news" className="text-blue-600 hover:underline text-sm font-medium">← Back to News</Link>
      </div>
    );
  }

  const related = NEWS.filter((n) => n.id !== article.id && n.category === article.category).slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero image */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        <img src={article.img} alt={article.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-blue-950/60" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-4xl mx-auto px-6 pb-8 w-full">
            <CategoryBadge category={article.category} />
            <h1 className="text-3xl md:text-4xl font-extrabold text-white mt-3 leading-tight">
              {article.title}
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* Breadcrumb + meta */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/news" className="hover:text-blue-600 transition">News</Link>
            <span>/</span>
            <span className="text-gray-800 font-medium line-clamp-1">{article.title}</span>
          </nav>
          <div className="flex items-center gap-3 text-xs text-gray-400">
            <span>{article.date}</span>
            <span>·</span>
            <span>{article.readTime}</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-8 md:p-10">
          {/* Summary */}
          <p className="text-lg text-gray-600 leading-relaxed border-l-4 border-blue-500 pl-4 mb-8 font-medium">
            {article.summary}
          </p>

          {/* Body */}
          {article.body ? (
            <div className="space-y-5">
              {article.body.map((para, i) => (
                <p key={i} className="text-gray-700 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 italic">Full article not available.</p>
          )}

          {article.source && article.link && (
            <div className="mt-8 pt-6 border-t border-gray-100">
              <p className="text-sm text-gray-500">
                Source:{' '}
                <a
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline font-medium"
                >
                  {article.source}
                </a>
              </p>
            </div>
          )}
        </div>

        {/* Back + related */}
        <div className="mt-10">
          <button
            onClick={() => navigate('/news')}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium text-sm mb-8 transition"
          >
            ← Back to News
          </button>

          {related.length > 0 && (
            <>
              <h3 className="text-xl font-extrabold text-gray-900 mb-5">Related Articles</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    to={item.link ? item.link : `/news/${item.id}`}
                    target={item.link ? '_blank' : undefined}
                    rel={item.link ? 'noopener noreferrer' : undefined}
                    className="bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden group"
                  >
                    <div className="h-36 overflow-hidden">
                      <img
                        src={item.img}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <CategoryBadge category={item.category} />
                      <p className="font-semibold text-gray-900 text-sm mt-2 line-clamp-2 leading-snug">
                        {item.title}
                      </p>
                      <p className="text-gray-400 text-xs mt-1">{item.date}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default NewsDetail;
