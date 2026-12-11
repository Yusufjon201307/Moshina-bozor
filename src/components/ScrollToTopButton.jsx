import React, { useEffect, useState } from 'react'

const ScrollToTopButton = () => {
  const [visible, setVisible] = useState(false)
  const [progress, setProgress] = useState(0)

  const radius = 22
  const circumference = 2 * Math.PI * radius

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop =
        window.scrollY ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0

      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight

      setVisible(scrollTop > 150)

      if (docHeight > 0) {
        const currentProgress = Math.min(
          Math.max(scrollTop / docHeight, 0),
          1
        )
        setProgress(currentProgress)
      } else {
        setProgress(0)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  if (!visible) return null

  const strokeDashoffset = circumference * (1 - progress)

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Sahifa tepasiga qaytish"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9999
      }}
      className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-md transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
    >
      <svg className="h-14 w-14 -rotate-90" viewBox="0 0 56 56">
        <circle
          cx="28"
          cy="28"
          r={radius}
          fill="none"
          stroke="#1e293b"
          strokeWidth="2"
        />
        <circle
          cx="28"
          cy="28"
          r={radius}
          fill="none"
          stroke="#e11d48"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>

      <svg
        className="absolute h-5 w-5 text-[#e11d48]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="18 15 12 9 6 15" />
      </svg>
    </button>
  )
}

export default ScrollToTopButton