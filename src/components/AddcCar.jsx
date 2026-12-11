import React, { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'

const initialForm = {
  name: '',
  phone: '',
  price: '',
  model: '',
  brand: '',
  year: '',
  mileage: '',
  region: '',
  color: '',
  description: ''
}

const AddCar = ({ onAddCar }) => {
  const [form, setForm] = useState(initialForm)
  const [images, setImages] = useState([])
  const [activeIndex, setActiveIndex] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const fileInputRef = useRef(null)
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleFilesChange = (e) => {
    const files = Array.from(e.target.files || [])
    if (!files.length) return

    const newUrls = files.slice(0, 5 - images.length).map((file) => URL.createObjectURL(file))
    setImages((prev) => [...prev, ...newUrls].slice(0, 5))
    setActiveIndex(0)
  }

  const handleRemoveImage = (indexToRemove) => {
    setImages((prev) => prev.filter((_, idx) => idx !== indexToRemove))
    setActiveIndex(0)
  }

  const handleClearAllImages = () => {
    setImages([])
    setActiveIndex(0)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const newCar = {
      id: Date.now(),
      brand: form.brand || form.model || 'Chevrolet',
      img:
        images[activeIndex] ||
        images[0] ||
        'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800',
      badge: 'Yangi',
      year: form.year || '2024',
      title: `${form.brand || ''} ${form.model || ''}`.trim() || 'Yangi avtomobil',
      mileage: form.mileage || '0',
      color: form.color || 'Qora',
      region: form.region || 'Toshkent',
      price: form.price || '150,000,000',
      desc: form.description || 'Holati yaxshi',
      sellerName: form.name,
      sellerPhone: form.phone
    }

    if (typeof onAddCar === 'function') {
      onAddCar(newCar)
    }

    setSubmitted(true)
    setTimeout(() => {
      navigate('/')
    }, 900)
  }

  return (
    <div className="w-full bg-white text-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
          <Link to="/" className="text-rose-600 hover:underline font-medium">
            Bosh sahifa
          </Link>
          <span>&gt;</span>
          <span>E&apos;lon joylash</span>
        </div>

        {/* Sahifa sarlavhasi */}
        <h1 className="text-2xl font-bold text-slate-900 pb-4 border-b border-slate-200">
          E&apos;lon joylash
        </h1>

        {/* Yuqori 5 ta rasm slot + o'chirish tugmasi */}
        <div className="flex items-center justify-between gap-4 py-5">
          <div className="flex items-center gap-2.5 flex-wrap">
            {[0, 1, 2, 3, 4].map((slotIdx) => {
              const preview = images[slotIdx]
              return (
                <div
                  key={slotIdx}
                  onClick={() => preview && setActiveIndex(slotIdx)}
                  className={`relative w-14 h-11 rounded border flex items-center justify-center overflow-hidden cursor-pointer transition ${
                    preview
                      ? activeIndex === slotIdx
                        ? 'border-teal-600 ring-1 ring-teal-600'
                        : 'border-slate-300'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  {preview ? (
                    <>
                      <img
                        src={preview}
                        alt={`Rasm ${slotIdx + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleRemoveImage(slotIdx)
                        }}
                        className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-black/65 text-white text-[10px] leading-none flex items-center justify-center"
                        title="Rasmni o'chirish"
                      >
                        ×
                      </button>
                    </>
                  ) : null}
                </div>
              )
            })}
          </div>

          <button
            type="button"
            onClick={handleClearAllImages}
            className="w-9 h-9 rounded bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center shrink-0 transition"
            title="Barcha rasmlarni o'chirish"
          >
            🗑️
          </button>
        </div>

        {/* Forma */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFilesChange}
            className="hidden"
          />

          {/* Yuqori qism: Chapda rasm yuklash qutisi, o'ngda 5 ta input */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-5 border border-slate-200 rounded-md h-[340px] flex flex-col items-center justify-center p-4 text-center bg-white">
              {images[activeIndex] ? (
                <img
                  src={images[activeIndex]}
                  alt="Tanlangan rasm"
                  className="w-full h-52 object-cover rounded mb-3"
                />
              ) : (
                <div className="text-slate-800 text-4xl mb-2">🖼️+</div>
              )}
              <p className="text-xs font-medium text-slate-700 mb-3">
                Mashina rasmlarini yuklash
              </p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="bg-teal-600 hover:bg-teal-700 text-white text-xs font-medium px-4 py-2 rounded transition"
              >
                Rasmlarni yuklash
              </button>
            </div>

            <div className="md:col-span-7 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">
                  Ism*
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Bekur"
                  className="w-full border border-slate-200 rounded px-3 py-2 text-xs text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-teal-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">
                  Telefon raqam*
                </label>
                <input
                  type="text"
                  name="phone"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+998 (__) ___-__-__"
                  className="w-full border border-slate-200 rounded px-3 py-2 text-xs text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-teal-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">
                  Mashina narxi*
                </label>
                <input
                  type="text"
                  name="price"
                  required
                  value={form.price}
                  onChange={handleChange}
                  placeholder="150,000,100 so'm"
                  className="w-full border border-slate-200 rounded px-3 py-2 text-xs text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-teal-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">
                  Mashina modeli*
                </label>
                <input
                  type="text"
                  name="model"
                  required
                  value={form.model}
                  onChange={handleChange}
                  placeholder="Chevrolet"
                  className="w-full border border-slate-200 rounded px-3 py-2 text-xs text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-teal-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">
                  Mashina markasi*
                </label>
                <input
                  type="text"
                  name="brand"
                  required
                  value={form.brand}
                  onChange={handleChange}
                  placeholder="Damas"
                  className="w-full border border-slate-200 rounded px-3 py-2 text-xs text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-teal-600"
                />
              </div>
            </div>
          </div>

          {/* 2-qator: Yil va Probeg */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                Mashina yili*
              </label>
              <input
                type="text"
                name="year"
                required
                value={form.year}
                onChange={handleChange}
                placeholder="2018"
                className="w-full border border-slate-200 rounded px-3 py-2 text-xs text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-teal-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                Mashina probegi*
              </label>
              <input
                type="text"
                name="mileage"
                required
                value={form.mileage}
                onChange={handleChange}
                placeholder="100,000 km"
                className="w-full border border-slate-200 rounded px-3 py-2 text-xs text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-teal-600"
              />
            </div>
          </div>

          {/* 3-qator: Manzil va Rang */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                Manzil*
              </label>
              <input
                type="text"
                name="region"
                required
                value={form.region}
                onChange={handleChange}
                placeholder="Andijon"
                className="w-full border border-slate-200 rounded px-3 py-2 text-xs text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-teal-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-1">
                Mashina rangi*
              </label>
              <input
                type="text"
                name="color"
                required
                value={form.color}
                onChange={handleChange}
                placeholder="Qora"
                className="w-full border border-slate-200 rounded px-3 py-2 text-xs text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-teal-600"
              />
            </div>
          </div>

          {/* Ko'proq ma'lumotlar */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1">
              Ko&apos;proq ma&apos;lumotlar*
            </label>
            <textarea
              name="description"
              rows={5}
              required
              value={form.description}
              onChange={handleChange}
              placeholder="Mashina holati sifati alo va hakazo..."
              className="w-full border border-slate-200 rounded px-3 py-2 text-xs text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-teal-600 resize-y"
            />
          </div>

          {submitted && (
            <p className="text-xs font-medium text-teal-700">
              E&apos;lon muvaffaqiyatli qo&apos;shildi! Bosh sahifaga o&apos;tilmoqda...
            </p>
          )}
          
          {/* Yashil yuborish tugmasi */}
          <div className="pt-1">
            <button
              type="submit"
              className="bg-teal-600 hover:bg-teal-700 text-white text-xs font-medium px-5 py-2.5 rounded transition"
            >
              E&apos;lonni joylash
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddCar