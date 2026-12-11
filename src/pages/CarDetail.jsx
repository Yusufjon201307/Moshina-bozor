import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { cars } from '../components/data'
import CarCard from '../components/CarCard'

const CarDetail = () => {
  const { id } = useParams()
  const car = cars.find((item) => String(item.id) === String(id)) || cars[0]

  const gallery = [car.img, car.img, car.img, car.img]
  const [activeImg, setActiveImg] = useState(1)
  const [showDetails, setShowDetails] = useState(true)

  useEffect(() => {
    setActiveImg(1)
  }, [id])

  const similarCars = cars
    .filter((item) => item.id !== car.id)
    .slice(0, 3)

  return (
    <div className="w-full bg-white text-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
          <Link to="/" className="text-rose-600 hover:underline font-medium">
            Bosh sahifa
          </Link>
          <span>&gt;</span>
          <Link to="/" className="text-rose-600 hover:underline font-medium">
            Mashinalar
          </Link>
          <span>&gt;</span>
          <span>{car.title}</span>
        </div>

        {/* Sahifa sarlavhasi + o'ngdagi 3 ta ikonka */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {car.title.replace(/^Chevrolet\s+/i, '').replace(/^Kia\s+/i, '') || car.title}
          </h1>
          <div className="flex items-center gap-2.5 text-xs text-slate-600">
            <span className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center">
              ♡
            </span>
            <span className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center">
              ⤴
            </span>
            <span className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center">
              👁
            </span>
          </div>
        </div>

        {/* Yuqori qism: Chapda katta rasm + pastki qismida turuvchi 4 ta kichik rasm */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
          <div className="lg:col-span-6 relative pb-5">
            <div className="relative rounded-lg overflow-hidden border border-slate-200 bg-slate-100 aspect-[4/3]">
              <img
                src={gallery[activeImg]}
                alt={car.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveImg((prev) => (prev === 0 ? gallery.length - 1 : prev - 1))}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 hover:bg-white text-slate-800 flex items-center justify-center shadow"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => setActiveImg((prev) => (prev + 1) % gallery.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 hover:bg-white text-slate-800 flex items-center justify-center shadow"
              >
                ›
              </button>
            </div>

            {/* Pastki 4 ta kichik rasm — katta rasmning pastki chetida rasmdagidek joylashgan */}
            <div className="relative z-10 -mt-9 flex items-center justify-center gap-2.5 px-3">
              {gallery.map((thumb, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImg(idx)}
                  className={`w-16 h-11 rounded-md overflow-hidden border-2 bg-white shadow-sm transition ${
                    activeImg === idx
                      ? 'border-rose-600'
                      : 'border-white/90 opacity-95 hover:opacity-100'
                  }`}
                >
                  <img
                    src={thumb}
                    alt={`Rasm ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">{car.title}</h2>
              <span className="text-xs font-extrabold italic tracking-wider text-slate-900 border border-slate-900 px-2 py-0.5 rounded">
                {car.brand.toUpperCase()}
              </span>
            </div>

            <p className="text-sm font-bold text-slate-900">
              Narxi: <span className="text-rose-600">{car.price}</span>
            </p>

            <div className="border-t border-slate-100 pt-3 space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400 shrink-0">Sotuvchi</span>
                <span className="flex-1 border-b border-dotted border-slate-200 mx-2" />
                <span className="font-medium text-slate-800">Inomjon</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400 shrink-0">Telefon raqam</span>
                <span className="flex-1 border-b border-dotted border-slate-200 mx-2" />
                <a href="tel:+998881690033" className="text-rose-600 font-medium">
                  +998(88) 169-00-33
                </a>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400 shrink-0">Telegram</span>
                <span className="flex-1 border-b border-dotted border-slate-200 mx-2" />
                <a href="https://t.me" target="_blank" rel="noreferrer" className="text-rose-600 font-medium">
                  @Inomjon
                </a>
              </div>
            </div>

            <div className="pt-2 space-y-2.5">
              <Link
                to="/contact"
                className="w-full bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold py-2.5 rounded flex items-center justify-center gap-2 transition"
              >
                <span>💬</span>
                <span>Xabar yozish...</span>
              </Link>

              <button
                type="button"
                onClick={() => setShowDetails((prev) => !prev)}
                className="w-full border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-medium py-2.5 rounded flex items-center justify-center gap-2 transition"
              >
                <span>ⓘ</span>
                <span>Ba&apos;tafsil ma&apos;lumot</span>
              </button>
            </div>
          </div>
        </div>

        {/* Ba'tafsil ma'lumot */}
        {showDetails && (
          <div className="mb-10">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Ba&apos;tafsil ma&apos;lumot</h2>
            <div className="space-y-2.5 text-xs max-w-4xl">
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400 shrink-0">Probeg</span>
                <span className="flex-1 border-b border-dotted border-slate-200 mx-2" />
                <span className="text-slate-800">{car.mileage}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400 shrink-0">Rangi</span>
                <span className="flex-1 border-b border-dotted border-slate-200 mx-2" />
                <span className="text-slate-800">{car.color}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400 shrink-0">Ishlab chiqarilgan yili</span>
                <span className="flex-1 border-b border-dotted border-slate-200 mx-2" />
                <span className="text-slate-800">{car.year}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400 shrink-0">Manzil</span>
                <span className="flex-1 border-b border-dotted border-slate-200 mx-2" />
                <span className="text-slate-800">{car.region}</span>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-xs font-bold text-slate-900 mb-1">Qo&apos;shimcha malumot</h3>
              <p className="text-xs text-slate-500">
                {car.desc || "Mashina urilmagan, qirilmagan. Tiniq holatda."}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Biz bilan bog'lanish banneri */}
      <section className="w-full bg-gradient-to-r from-slate-950 via-rose-950 to-slate-950 text-white py-10 px-4 my-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-xl font-bold">Biz bilan bog&apos;lanish</h2>
          <p className="text-xs text-slate-300 mt-2 max-w-md leading-relaxed">
            Sizda muammo yoki taklif bormi? Unday bo&apos;lsa biz bilan tezkor bog&apos;laning!
            Barcha murojaatlar 3 ish kuni ichida ko&apos;rib chiqiladi.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <Link
              to="/contact"
              className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold px-4 py-2 rounded"
            >
              Telegram
            </Link>
            <Link
              to="/contact"
              className="bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold px-4 py-2 rounded"
            >
              Ko&apos;proq
            </Link>
          </div>
        </div>
      </section>

      {/* Modeldagi boshqa mashinalar */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 pt-4 pb-12">
        <h2 className="text-lg font-bold text-slate-900 mb-5">
          {car.brand} modelidagi moshinalar
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {similarCars.map((item) => (
            <CarCard key={item.id} car={item} />
          ))}
        </ul>
      </section>
    </div>
  )
}

export default CarDetail