import React from 'react'
import { Link } from 'react-router'
import NotFound from '../img/car1.jpg'

const PNF = ({ image = NotFound, label = "Bosh sahifa" }) => {
  return (
    <div className="text-center pt-5 flex flex-col items-center">
      <img className="mb-3 rounded-lg" width={500} src={image} alt="Sahifa topilmadi" />
      <Link className="text-blue-500 font-medium text-4xl mb-3" to="/">{label}</Link>
    </div>
  )
}

export default PNF