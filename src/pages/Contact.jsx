import React from 'react'
import { Link } from 'react-router'

const Contact = () => {
  return (
    <div className="w-full bg-white text-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-7">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
          <Link to="/" className="text-rose-600 hover:underline font-medium">
            Bosh sahifa
          </Link>
          <span>&gt;</span>
          <span>Bog&apos;lanish</span>
        </div>

        {/* Sahifa sarlavhasi */}
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
          Bog&apos;lanish
        </h1>

        {/* Yuqori 3 ta ma'lumot kartochkasi */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="border border-slate-200 rounded-xl p-4 flex items-start gap-3.5 bg-white">
            <span className="text-rose-600 text-lg mt-0.5">📍</span>
            <div>
              <h2 className="text-xs font-bold text-slate-900">Manzil</h2>
              <p className="text-xs text-slate-500 mt-1">
                Andijon shahar, Qo&apos;shariq 22-uy
              </p>
            </div>
          </div>

          <div className="border border-slate-200 rounded-xl p-4 flex items-start gap-3.5 bg-white">
            <span className="text-rose-600 text-lg mt-0.5">📞</span>
            <div>
              <h2 className="text-xs font-bold text-slate-900">Telefon raqam</h2>
              <p className="text-xs text-slate-500 mt-1">
                +998(88) 169-00-33
              </p>
            </div>
          </div>

          <div className="border border-slate-200 rounded-xl p-4 flex items-start gap-3.5 bg-white">
            <span className="text-rose-600 text-lg mt-0.5">🕒</span>
            <div>
              <h2 className="text-xs font-bold text-slate-900">Ish vaqti</h2>
              <p className="text-xs text-slate-500 mt-1">
                9:00 dan 18:00 gacha
              </p>
            </div>
          </div>
        </div>

        {/* Pastki qism: Chapda Umumiy ma'lumotlar, o'ngda xarita */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-sm font-bold text-slate-900">Umumiy ma&apos;lumotlar:</h2>

            <div>
              <p className="text-xs text-slate-400">Kompaniya nomi</p>
              <p className="text-xs font-semibold text-slate-900 mt-0.5">
                &quot;Mashina bozor&quot; MCHJ
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">To&apos;liq manzil</p>
              <p className="text-xs font-semibold text-slate-900 mt-0.5">
                Andijon viloyati, Andijon shahar, Qo&apos;shariq daxasi 22-uy
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">INN:</p>
              <p className="text-xs font-semibold text-slate-900 mt-0.5">
                540508146785
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">Bosh direktor:</p>
              <p className="text-xs font-semibold text-slate-900 mt-0.5">
                Andarov Bektur Ibroximjon o&apos;g&apos;li
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 relative rounded-lg overflow-hidden border border-slate-200 h-[310px]">
            <iframe
              title="Andijon xaritasi"
              src="https://www.google.com/maps?q=Andijon,Qo'shariq&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
            />
            <a
              href="https://www.google.com/maps/search/?api=1&query=Andijon+Qoshariq"
              target="_blank"
              rel="noreferrer"
              className="absolute top-3 left-3 bg-white text-blue-600 text-xs font-medium px-3 py-1.5 rounded shadow border border-slate-200 hover:bg-slate-50"
            >
              Open in Maps ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact