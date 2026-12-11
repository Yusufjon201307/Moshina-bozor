import React from 'react'
import { useParams } from 'react-router'
import { news } from '../components/data'

const NewsDetail = () => {
  const params = useParams();
  const newsObj = news.find((newbek) => newbek.id == params.id)
  return (
    <div className='w-full max-w-7xl mx-auto px-5 py-16'>
      <img src={newsObj.img} alt={newsObj.title} />
      <h1 className='font-bold text-2xl my-5'>{newsObj.title}</h1>
      <p>{newsObj.desc}</p>
    </div>
  )
}

export default NewsDetail