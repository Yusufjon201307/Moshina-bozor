import React, { useEffect, useState } from 'react'
import { Link } from 'react-router'
import CarCard from '../components/CarCard'
import car1 from '../img/car1.jpg'
import {
  cars,
  brandsData,
  reviewsData,
  bestOfferCar,
  latestNews
} from '../components/data'

const Home = ({ heroImage = car1 }) => {
  const [selectedBrand, setSelectedBrand] = useState("All")
  const [userAds, setUserAds] = useState([])

  useEffect(() => {
    try {
      const savedAds = JSON.parse(localStorage.getItem('ads') || '[]')
      if (Array.isArray(savedAds)) {
        const normalizedAds = savedAds.map((ad, index) => ({
          id: ad.id ?? `user-ad-${index}`,
          title: ad.title || "Nomsiz avtomobil",
          brand: ad.brand || "Boshqa",
          price: ad.price || "Kelishiladi",
          year: ad.year || "",
          img: ad.image || car1,
          description: ad.description || ""
        }))
        setUserAds(normalizedAds)
      }
    } catch {
      setUserAds([])
    }
  }, [])

  const allCars = [...userAds, ...cars]

  const visibleCars =
    selectedBrand === "All"
      ? allCars
      : allCars.filter(
          (item) => (item.brand || "").toLowerCase() === selectedBrand.toLowerCase()
        )

  return (
    <div className="w-full bg-white text-slate-900">
      {/* Yuqori Hero banner */}
      <section className="relative w-full h-100 md:h-120 bg-slate-950 overflow-hidden">
        <img
          src={heroImage}
          alt="Mashina bozor"
          className="block w-full h-full object-cover object-center pointer-events-none select-none"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/75 pointer-events-none" />

        <div className="absolute inset-0 z-20 flex items-center">
          <div className="w-full max-w-6xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            {/* Chap taraf */}
            <div className="max-w-lg text-white">
              <p className="text-xs text-white/85 mb-2">Mashina bozor</p>
              <h1 className="text-3xl sm:text-[42px] font-extrabold leading-[1.15] tracking-tight text-white">
                O&apos;zbekistondagi №1 mashina bozor sayti!
              </h1>
              <Link
                to="/catalog"
                className="mt-6 inline-block bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold px-5 py-2.5 rounded-sm shadow transition"
              >
                Mashinalarni ko&apos;rsatish
              </Link>
            </div>

            {/* O'ng taraf */}
            <div className="hidden md:flex flex-col justify-center max-w-67.5 text-white space-y-6 md:mt-20">
              <div>
                <h3 className="text-sm font-bold text-white">Keng imkoniyatlar</h3>
                <p className="text-xs text-white/85 leading-relaxed mt-1">
                  Keng tanlov va imkoniyatlar faqatgina bizda!
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Tezkor</h3>
                <p className="text-xs text-white/85 leading-relaxed mt-1">
                  Mashinalarni tezkorlik bilan soting va sotib oling!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mavjud avtomashina markalari */}
      <section className="max-w-6xl mx-auto px-4 pt-8 pb-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Mavjud avtomashina markalari</h2>
          {selectedBrand !== "All" && (
            <button
              type="button"
              onClick={() => setSelectedBrand("All")}
              className="text-xs text-rose-600 underline"
            >
              Barchasini ko&apos;rsatish
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-3">
          {brandsData.map((brand) => (
            <button
              key={brand.id}
              type="button"
              onClick={() =>
                setSelectedBrand((prev) => (prev === brand.name ? "All" : brand.name))
              }
              className={`border rounded-md px-4 py-2 text-xs font-medium flex items-center gap-3 transition ${
                selectedBrand === brand.name
                  ? "border-rose-600 bg-rose-50 text-rose-700"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
              }`}
            >
              <span>{brand.name}</span>
              <span className="text-slate-400">{brand.count}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Yangi avtomobillar */}
      <section id="yangi-avtomobillar" className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold">
            {selectedBrand === "All" ? "Yangi avtomobillar" : `${selectedBrand} avtomobillari`}
          </h2>
          <span className="text-xs text-slate-500">{visibleCars.length} ta mashina</span>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </ul>
      </section>

      {/* Mashinalar haqida sharxlar */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold">Mashinalar haqida sharxlar</h2>
          <Link to="/about" className="text-xs underline text-slate-600">
            Barcha sharxlar
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {reviewsData.map((rev) => (
            <div
              key={rev.id}
              className="border border-slate-200 rounded-lg p-4 bg-white flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-bold text-slate-900">Muallif: {rev.author}</p>
                <p className="text-xs text-rose-600 mt-0.5">{rev.carName} haqida sharx</p>
                <p className="text-xs text-slate-500 mt-2">
                  Baho: {"⭐".repeat(rev.rating)}
                </p>
                <p className="text-xs text-slate-700 mt-2">{rev.text}</p>
              </div>
              <div className="mt-4 pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>{rev.likes} kishi yoqtirdi</span>
                <span>👍</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Biz bilan bog'lanish banneri */}
      <section className="w-full bg-gradient-to-r from-slate-950 via-rose-950 to-slate-950 text-white py-10 px-4 my-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-xl font-bold">Biz bilan bog&apos;lanish</h2>
          <p className="text-xs text-slate-300 mt-2 max-w-xl mx-auto leading-relaxed">
            Sizda muammo yoki taklif bormi? Unday bo&apos;lsa biz bilan tezkor bog&apos;laning!
            Barcha murojaatlar 3 ish kuni ichida ko&apos;rib chiqiladi.
          </p>
          <div className="mt-4 flex items-center justify-center gap-3">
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

      {/* Eng yaxshi takliflar */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-center text-xl font-bold mb-5">
          <span className="text-rose-600">Eng yaxshi</span> takliflar
        </h2>
        <div className="max-w-3xl mx-auto border border-slate-200 rounded-xl p-5 shadow-sm bg-white grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <img
            src={bestOfferCar.img}
            alt={bestOfferCar.title}
            className="w-full h-48 object-cover rounded-lg bg-slate-900"
          />
          <div>
            <h3 className="font-bold text-base text-slate-900">{bestOfferCar.title}</h3>
            <div className="mt-2 text-xs text-slate-600 space-y-1">
              <p className="flex justify-between">
                <span>Probeg</span>
                <span>{bestOfferCar.mileage}</span>
              </p>
              <p className="flex justify-between">
                <span>Rangi</span>
                <span>{bestOfferCar.color}</span>
              </p>
            </div>
            <div className="mt-3 bg-slate-100 rounded p-2.5 text-xs flex items-center justify-between">
              <span>Hudud: {bestOfferCar.region}</span>
              <span className="font-bold text-rose-600">Narxi: {bestOfferCar.price}</span>
            </div>
            <Link
              to={`/car/${bestOfferCar.id}`}
              className="mt-3 block w-full text-center bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold py-2 rounded"
            >
              Batafsil
            </Link>
          </div>
        </div>
      </section>

      {/* So'nggi yangiliklar */}
      <section className="max-w-6xl mx-auto px-4 pt-4 pb-12">
        <h2 className="text-lg font-bold mb-4">So&apos;nggi yangiliklar</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {latestNews.map((newsItem) => (
            <div key={newsItem.id} className="border border-slate-100 rounded-lg overflow-hidden">
              <img
                src={newsItem.img}
                alt={newsItem.title}
                className="w-full h-36 object-cover"
              />
              <div className="p-3">
                <h3 className="text-xs font-semibold text-slate-800 line-clamp-2">
                  {newsItem.title}
                </h3>
                <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
                  <span>📅 {newsItem.date}</span>
                  <Link to={`/car/${newsItem.id}`} className="text-rose-600 font-medium">
                    Batafsil o&apos;qish
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home