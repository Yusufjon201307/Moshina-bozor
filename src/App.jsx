import React, { useEffect } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import car1 from './img/car1.jpg'
import MainLayout from './layout/MainLayout'
import Home from './pages/Home'
import Catalog from './components/Catalog'
import CarDetail from './pages/CarDetail'
import About from './pages/About'
import Contact from './pages/Contact'
import News from './components/New'
import NewsDetail from './pages/NewsDetail'
import AddcCar from './components/AddcCar'
import PNF from './pages/PNF'

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'catalog', element: <Catalog /> },
      { path: 'car/:id', element: <CarDetail /> },
      { path: 'about', element: <About /> },
      { path: 'contact', element: <Contact /> },
      { path: 'news', element: <News /> },
      { path: 'news/:id', element: <NewsDetail /> },
      { path: 'add-car', element: <AddcCar /> },
      { path: '*', element: <PNF /> }
    ]
  }
])

const App = () => {
  useEffect(() => {
    let link = document.querySelector("link[rel~='icon']")
    if (!link) {
      link = document.createElement('link')
      link.rel = 'icon'
      document.head.appendChild(link)
    }
    link.href = car1
  }, [])

  return <RouterProvider router={router} />
}

export default App