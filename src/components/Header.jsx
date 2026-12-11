import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import car1 from '../img/car1.jpg'

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchText, setSearchText] = useState('')
  const { pathname } = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    setMenuOpen(false)
    setSearchOpen(false)
  }, [pathname])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    setSearchOpen(false)
    navigate('/catalog')
  }

  const companyLinks = [
    {
      title: 'Katalog',
      desc: "O'zingizga kerakli bo'lgan mashinani toping",
      to: '/catalog',
      icon: (
        <svg className="w-4 h-4 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <line x1="4" y1="7" x2="14" y2="7" />
          <line x1="4" y1="12" x2="12" y2="12" />
          <line x1="4" y1="17" x2="10" y2="17" />
        </svg>
      )
    },
    {
      title: 'Yangiliklar',
      desc: "Eng so'nggi yangiliklardan boxabar bo'ling",
      to: '/news',
      icon: (
        <svg className="w-4 h-4 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
          <path d="M10 6h8v4h-8V6Z" />
        </svg>
      )
    },
    {
      title: 'Reyting',
      desc: "O'z mashinangiz reytingini aniqlab oling",
      to: '/catalog',
      icon: (
        <svg className="w-4 h-4 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <line x1="7" y1="10" x2="7" y2="17" />
          <line x1="12" y1="7" x2="12" y2="17" />
          <line x1="17" y1="13" x2="17" y2="17" />
        </svg>
      )
    },
    {
      title: 'Sharx qoldirish',
      desc: "Siz bilgan mashina bo'yicha sharx qoldiring",
      to: '/about',
      icon: (
        <svg className="w-4 h-4 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      )
    },
    {
      title: "Bog'lanish",
      desc: "Muammo bormi? Biz bilan bog'laning",
      to: '/contact',
      icon: (
        <svg className="w-4 h-4 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
          <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
        </svg>
      )
    }
  ]

  const contactItems = [
    {
      title: 'Telefon raqam',
      desc: 'Du - shan, 9:00 dan 20:00 gacha ochiq',
      to: '/contact',
      icon: (
        <svg className="w-4 h-4 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      )
    },
    {
      title: 'E-pochta',
      desc: "Murojaatingiz 3 ish kuni ichida ko'rib chiqiladi",
      to: '/contact',
      icon: (
        <svg className="w-4 h-4 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      )
    },
    {
      title: 'Telegram bot',
      desc: "Eng qisqa vaqt ichida muammoilaringiz hal bo'ladi",
      to: '/contact',
      icon: (
        <svg className="w-4 h-4 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="m22 2-7 20-4-9-9-4Z" />
          <path d="M22 2 11 13" />
        </svg>
      )
    }
  ]

  return (
    <header className="relative z-40 bg-white border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
            className="w-9 h-9 flex items-center justify-center rounded-md hover:bg-slate-100 transition cursor-pointer"
          >
            {menuOpen ? (
              <svg className="w-5 h-5 text-slate-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-slate-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="12" x2="15" y2="12" />
                <line x1="4" y1="18" x2="20" y2="18" />
              </svg>
            )}
          </button>

          <Link to="/" className="flex items-center gap-2.5">
            <img
              src={car1}
              alt="MashinaBozor"
              className="w-9 h-9 rounded-full object-cover border border-slate-200"
            />
            <span className="font-bold text-base tracking-tight text-slate-900">
              MashinaBozor
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link
            to="/add-car"
            className="bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-medium px-3.5 py-2 rounded-md flex items-center gap-1.5 transition"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m3 11 18-5v12L3 14v-3z" />
              <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
            </svg>
            <span>E&apos;lon joylash</span>
          </Link>

          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Qidiruv"
            className="p-1.5 rounded-md hover:bg-slate-100 text-slate-700 transition cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </button>

          <Link
            to="/catalog"
            aria-label="Sevimlilar"
            className="relative p-1.5 rounded-md hover:bg-slate-100 text-slate-700 transition"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
            <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-rose-600" />
          </Link>

          <Link
            to="/contact"
            aria-label="Kirish"
            className="p-1.5 rounded-md hover:bg-slate-100 text-slate-700 transition"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
              <polyline points="10 17 15 12 10 7" />
              <line x1="15" y1="12" x2="3" y2="12" />
            </svg>
          </Link>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-slate-100 bg-slate-50 px-4 py-3">
          <form onSubmit={handleSearchSubmit} className="max-w-3xl mx-auto flex gap-2">
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Mashina modeli yoki markasini qidiring..."
              className="flex-1 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-800 focus:outline-none focus:border-slate-500"
            />
            <button
              type="submit"
              className="rounded-md bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium px-4 py-2 transition cursor-pointer"
            >
              Qidirish
            </button>
          </form>
        </div>
      )}

      {menuOpen && (
        <div className="w-full bg-white border-t border-slate-200 shadow-lg">
          <div className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h3 className="text-sm font-bold text-slate-900 mb-5">Kompaniya</h3>
              <ul className="space-y-4">
                {companyLinks.map((item) => (
                  <li key={item.title}>
                    <Link
                      to={item.to}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-start gap-3.5 group"
                    >
                      <span className="mt-0.5 w-9 h-9 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0 group-hover:border-slate-300">
                        {item.icon}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-slate-900 group-hover:text-rose-600 transition">
                          {item.title}
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-900 mb-5">Tezkor bog&apos;lanish</h3>
              <ul className="space-y-4">
                {contactItems.map((item) => (
                  <li key={item.title}>
                    <Link
                      to={item.to}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-start gap-3.5 group"
                    >
                      <span className="mt-0.5 w-9 h-9 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0 group-hover:border-slate-300">
                        {item.icon}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-slate-900 group-hover:text-rose-600 transition">
                          {item.title}
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header