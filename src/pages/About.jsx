import React, { useState } from 'react'

const About = () => {
  const [form, setForm] = useState({
    name: '',
    brand: '',
    model: '',
    rating: '',
    comment: '',
    anonymous: false
  })
  const [submittedMessage, setSubmittedMessage] = useState('')

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const existingReviews = JSON.parse(localStorage.getItem('reviews') || '[]')
    const newReview = {
      id: Date.now(),
      author: form.anonymous ? 'Anonim' : form.name.trim() || 'Ahmadaliyev',
      brand: form.brand.trim(),
      carName: form.model.trim(),
      rating: form.rating.trim(),
      text: form.comment.trim(),
      createdAt: new Date().toLocaleDateString('uz-UZ')
    }

    localStorage.setItem('reviews', JSON.stringify([newReview, ...existingReviews]))
    setSubmittedMessage('Sharxingiz muvaffaqiyatli yuborildi!')

    setForm({
      name: '',
      brand: '',
      model: '',
      rating: '',
      comment: '',
      anonymous: false
    })
  }

  return (
    <section className="max-w-4xl mx-auto px-4 py-10 bg-white">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-800 mb-2">
              Ism<span className="text-rose-600">*</span>
            </label>
            <input
              id="name"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Ahmadaliyev"
              required={!form.anonymous}
              className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-slate-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="model" className="block text-sm font-medium text-slate-800 mb-2">
              Mashina modeli<span className="text-rose-600">*</span>
            </label>
            <input
              id="model"
              type="text"
              name="model"
              value={form.model}
              onChange={handleChange}
              placeholder="Chevrolet"
              required
              className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-slate-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="brand" className="block text-sm font-medium text-slate-800 mb-2">
              Mashina markasi<span className="text-rose-600">*</span>
            </label>
            <input
              id="brand"
              type="text"
              name="brand"
              value={form.brand}
              onChange={handleChange}
              placeholder="Damas"
              required
              className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-slate-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="rating" className="block text-sm font-medium text-slate-800 mb-2">
              Baholash<span className="text-rose-600">*</span>
            </label>
            <input
              id="rating"
              type="text"
              name="rating"
              value={form.rating}
              onChange={handleChange}
              placeholder="A'lo"
              required
              className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-slate-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="comment" className="block text-sm font-medium text-slate-800 mb-2">
            Sharx<span className="text-rose-600">*</span>
          </label>
          <textarea
            id="comment"
            name="comment"
            rows="6"
            value={form.comment}
            onChange={handleChange}
            placeholder="Mashinaga gap yo'q..."
            required
            className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-slate-500 focus:outline-none resize-y"
          />
        </div>

        <div className="flex items-center gap-2.5">
          <input
            id="anonymous"
            type="checkbox"
            name="anonymous"
            checked={form.anonymous}
            onChange={handleChange}
            className="h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
          />
          <label htmlFor="anonymous" className="text-sm text-slate-700 select-none">
            Anonim yuborish
          </label>
        </div>

        <div>
          <button
            type="submit"
            className="w-full sm:w-56 rounded-md bg-[#0f8a7a] hover:bg-[#0c7366] text-white text-sm font-medium py-2.5 px-6 transition cursor-pointer"
          >
            Yuborish
          </button>
        </div>

        {submittedMessage && (
          <p className="text-sm font-medium text-[#0f8a7a]">{submittedMessage}</p>
        )}
      </form>
    </section>
  )
}

export default About