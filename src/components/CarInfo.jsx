import React from 'react'

const CarInfo = ({ car }) => {
  return (
    <div>
      <img src={car.img} alt={car.title} className="w-full max-h-[450px] object-cover" />
      <h1 className="font-bold text-2xl my-5">{car.title}</h1>
      <p className="font-semibold text-lg mb-2">{car.price} ({car.year})</p>
      <p>{car.desc}</p>
    </div>
  )
}

export default CarInfo