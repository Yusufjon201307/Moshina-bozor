import React from 'react'
import { Link } from 'react-router'

const CarCard = ({ car }) => {
  if (!car) return null

  return (
    <li className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm hover:shadow transition flex flex-col justify-between">
      <div>
        <Link to={`/car/${car.id}`} className="block relative h-44 bg-slate-100 overflow-hidden">
          <img
            src={car.img}
            alt={car.title}
            className="w-full h-full object-cover hover:scale-105 transition duration-300"
          />
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
            {car.badge && (
              <span className="bg-rose-600 text-white text-[10px] font-semibold px-2 py-0.5 rounded">
                {car.badge}
              </span>
            )}
            {car.year && (
              <span className="bg-slate-800/85 text-white text-[10px] font-medium px-2 py-0.5 rounded">
                {car.year}
              </span>
            )}
          </div>
        </Link>

        <div className="p-4">
          <Link to={`/car/${car.id}`} className="font-bold text-sm text-slate-900 hover:text-rose-600">
            {car.title}
          </Link>

          <div className="mt-3 space-y-1.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-400">Probeg</span>
              <span className="flex-1 border-b border-dotted border-slate-200 mx-1" />
              <span className="text-slate-700">{car.mileage}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-400">Rangi</span>
              <span className="flex-1 border-b border-dotted border-slate-200 mx-1" />
              <span className="text-slate-700">{car.color}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 pb-4">
        <div className="bg-slate-50 rounded-lg px-3 py-2 text-xs flex items-center justify-between">
          <span className="text-slate-500">Hudud: {car.region}</span>
          <span className="font-bold text-rose-600">Narxi: {car.price}</span>
        </div>
      </div>
    </li>
  )
}

export default CarCard