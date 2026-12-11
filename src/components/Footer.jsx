import React from 'react'
import { Link } from 'react-router'

const Footer = () => {
  return (

    <footer className="bg-[#06131c] text-white py-6 px-4">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <Link to="/" className="text-lg font-bold text-white tracking-tight">
          Moshina bozor
        </Link>

        <nav className="flex flex-wrap items-center gap-6 text-xs text-slate-200">
          <Link to="/catalog" className="hover:text-white transition">
            Katalog
          </Link>
          <Link to="/news" className="hover:text-white transition">
            Yangiliklar
          </Link>
          <Link to="/add-car" className="hover:text-white transition">
            Elon joylash
          </Link>
          <Link to="/about" className="hover:text-white transition">
            Sharx qoldirish
          </Link>
          <Link to="/contact" className="hover:text-white transition">
            Bog&apos;lanish
          </Link>
        </nav>

        <a
          href="tel:998881690033"
          className="text-sm font-bold text-white tracking-wide hover:text-rose-400 transition"
        >
          99888 169-00-33
        </a>
      </div>
    </footer>
  )
}

export default Footer