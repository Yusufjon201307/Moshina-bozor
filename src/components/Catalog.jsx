import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router'
import { cars as dataCars } from './data'
import CarCard from './CarCard'
import car1 from '../img/car1.jpg'
import car2 from '../img/car2.jpg'
import car3 from '../img/car3.jpg'

const defaultCars = [
  {
    id: 1,
    title: 'Carved',
    brand: 'Chevrolet',
    year: '2023',
    mileage: '10000',
    color: 'qora',
    region: 'Buxoro',
    price: '180 000 000',
    badge: 'Top',
    img: car1
  },
  {
    id: 2,
    title: 'Fort',
    brand: 'Chevrolet',
    year: '2023',
    mileage: '8300',
    color: 'qora',
    region: 'Samarqand',
    price: '230 000 000',
    badge: 'Top',
    img: car2
  },
  {
    id: 3,
    title: 'Chevrolet Monza',
    brand: 'Chevrolet',
    year: '2023',
    mileage: '0',
    color: 'qora',
    region: 'Buxoro',
    price: '189 000 000',
    badge: 'Top',
    img: car3
  }
]

const Catalog = () => {
  const carList = useMemo(() => {
    if (Array.isArray(dataCars) && dataCars.length > 0) {
      return dataCars
    }
    return defaultCars
  }, [])

  const [selectedModel, setSelectedModel] = useState('')
  const [selectedBrand, setSelectedBrand] = useState('')
  const [selectedYear, setSelectedYear] = useState('')
  const [selectedRegion, setSelectedRegion] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [showTopBtn, setShowTopBtn] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setShowTopBtn(window.scrollY > 250)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const models = useMemo(() => {
    const source = selectedBrand
      ? carList.filter(
          (c) => String(c.brand || '').toLowerCase() === selectedBrand.toLowerCase()
        )
      : carList
    return [...new Set(source.map((c) => c.title).filter(Boolean))]
  }, [carList, selectedBrand])

  const brands = useMemo(
    () => [...new Set(carList.map((c) => c.brand).filter(Boolean))],
    [carList]
  )
  const years = useMemo(
    () => [...new Set(carList.map((c) => String(c.year)).filter(Boolean))],
    [carList]
  )
  const regions = useMemo(
    () => [...new Set(carList.map((c) => c.region).filter(Boolean))],
    [carList]
  )
  const colors = useMemo(
    () => [...new Set(carList.map((c) => c.color).filter(Boolean))],
    [carList]
  )

  const handleBrandChange = (value) => {
    setSelectedBrand(value)
    if (value && selectedModel) {
      const stillValid = carList.some(
        (c) =>
          String(c.brand || '').toLowerCase() === value.toLowerCase() &&
          c.title === selectedModel
      )
      if (!stillValid) {
        setSelectedModel('')
      }
    }
  }

  const filteredCars = useMemo(() => {
    return carList.filter((car) => {
      if (
        selectedModel &&
        String(car.title || '').toLowerCase() !== selectedModel.toLowerCase()
      ) {
        return false
      }
      if (
        selectedBrand &&
        String(car.brand || '').toLowerCase() !== selectedBrand.toLowerCase()
      ) {
        return false
      }
      if (selectedYear && String(car.year) !== String(selectedYear)) {
        return false
      }
      if (
        selectedRegion &&
        String(car.region || '').toLowerCase() !== selectedRegion.toLowerCase()
      ) {
        return false
      }
      if (
        selectedColor &&
        String(car.color || '').toLowerCase() !== selectedColor.toLowerCase()
      ) {
        return false
      }
      return true
    })
  }, [carList, selectedModel, selectedBrand, selectedYear, selectedRegion, selectedColor])

  const hasActiveFilter =
    selectedModel || selectedBrand || selectedYear || selectedRegion || selectedColor

  const handleReset = () => {
    setSelectedModel('')
    setSelectedBrand('')
    setSelectedYear('')
    setSelectedRegion('')
    setSelectedColor('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const listEl = document.getElementById('catalog-results')
    if (listEl) {
      listEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="w-full bg-white text-slate-900 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-6">
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
          <Link to="/" className="text-rose-600 hover:underline font-medium">
            Bosh sahifa
          </Link>
          <span>&gt;</span>
          <span>Mashinalar</span>
        </div>

        <div className="flex items-center justify-between mb-5">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Katalog
          </h1>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-rose-600 hover:underline cursor-pointer"
            >
              Filtrni tozalash
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="w-full border border-slate-200 rounded-[4px] px-3 py-2.5 text-xs text-slate-700 bg-white focus:outline-none focus:border-rose-500"
            >
              <option value="">Modelni tanlang</option>
              {models.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>

            <select
              value={selectedBrand}
              onChange={(e) => handleBrandChange(e.target.value)}
              className="w-full border border-slate-200 rounded-[4px] px-3 py-2.5 text-xs text-slate-700 bg-white focus:outline-none focus:border-rose-500"
            >
              <option value="">Markani tanlang</option>
              {brands.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>

            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full border border-slate-200 rounded-[4px] px-3 py-2.5 text-xs text-slate-700 bg-white focus:outline-none focus:border-rose-500"
            >
              <option value="">Yilni tanlang</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full border border-slate-200 rounded-[4px] px-3 py-2.5 text-xs text-slate-700 bg-white focus:outline-none focus:border-rose-500"
            >
              <option value="">Viloyatni tanlang</option>
              {regions.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>

            <select
              value={selectedColor}
              onChange={(e) => setSelectedColor(e.target.value)}
              className="w-full border border-slate-200 rounded-[4px] px-3 py-2.5 text-xs text-slate-700 bg-white focus:outline-none focus:border-rose-500"
            >
              <option value="">Rangni tanlang</option>
              {colors.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <button
              type="submit"
              className="w-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold py-2.5 px-4 rounded-[4px] transition cursor-pointer"
            >
              {`${filteredCars.length} ta moshina`}
            </button>
          </div>
        </form>

        <div id="catalog-results">
          {filteredCars.length > 0 ? (
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pb-10">
              {filteredCars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </ul>
          ) : (
            <div className="text-center py-12 border border-dashed border-slate-200 rounded-xl mb-10">
              <p className="text-sm font-bold text-slate-800">Mos mashina topilmadi</p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-3 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold px-4 py-2 rounded-[4px] cursor-pointer"
              >
                Filtrni tozalash
              </button>
            </div>
          )}
        </div>
      </div>

      {showTopBtn && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Yuqoriga qaytish"
          className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-white border-[3px] border-rose-600 shadow-md flex items-center justify-center text-rose-600 hover:bg-rose-50 active:scale-95 transition cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
          >
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </button>
      )}
    </div>
  )
}

export default Catalog