import React from 'react'
import { Link } from 'react-router'
import { latestNews } from './data'

const New = () => {
  const newsList = Array.isArray(latestNews) ? latestNews : []

  return (
    <section className="max-w-6xl mx-auto px-4 py-8 bg-white">
      {/* Breadcrumb */}
      <nav className="text-xs mb-4 flex items-center gap-2">
        <Link to="/" className="text-rose-600 hover:underline font-medium">
          Bosh sahifa
        </Link>
        <span className="text-slate-400">&gt;</span>
        <span className="text-slate-500">Yangiliklar</span>
      </nav>

      {/* Sarlavha */}
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Yangiliklar</h1>

      {/* 3 ustunli kartochkalar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {newsList.map((item, index) => {
          const id = item.id ?? index + 1
          return (
            <article
              key={id}
              className="bg-white rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <img
                  src={item.img || item.image}
                  alt={item.title}
                  className="w-full h-48 object-cover rounded-xl bg-slate-100"
                />
                <h2 className="mt-3 text-sm font-semibold text-slate-900 leading-snug line-clamp-2">
                  {item.title}
                </h2>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-slate-500">
                  <svg
                    className="w-3.5 h-3.5 text-slate-600"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  <span>{item.date}</span>
                </span>

                <Link
                  to={`/news/${id}`}
                  className="text-rose-600 font-medium hover:underline"
                >
                  Ba&apos;tafsil o&apos;qish
                </Link>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default New