'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      const currentScroll = window.scrollY

      if (totalScroll > 0) {
        setScrollProgress((currentScroll / totalScroll) * 100)
      }

      if (currentScroll > 320) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  // Circular progress calculations
  const radius = 18
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-6 right-6 z-40"
        >
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top of page"
            className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 shadow-xl hover:shadow-2xl border border-gray-100 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
          >
            {/* SVG Circular Progress Ring */}
            <svg className="absolute inset-0 w-12 h-12 -rotate-90 pointer-events-none" viewBox="0 0 44 44">
              {/* Background Ring */}
              <circle
                cx="22"
                cy="22"
                r={radius}
                className="stroke-gray-200 dark:stroke-gray-700 fill-none"
                strokeWidth="2.5"
              />
              {/* Progress Ring */}
              <circle
                cx="22"
                cy="22"
                r={radius}
                className="stroke-primary fill-none transition-all duration-100 ease-out"
                strokeWidth="2.5"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>

            {/* Arrow Icon */}
            <ArrowUp
              size={18}
              className="text-gray-700 dark:text-gray-300 group-hover:text-primary dark:group-hover:text-primary group-hover:-translate-y-0.5 transition-all"
            />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
