'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Mail, CheckCircle2, Globe2, Code, Zap } from 'lucide-react'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const highlights = [
    {
      icon: <Code className="text-primary" size={20} />,
      title: 'Full-Stack Architecture',
      description: 'Building end-to-end web apps with Next.js, React, Node.js, and SQLite/REST APIs.',
    },
    {
      icon: <Zap className="text-secondary" size={20} />,
      title: 'Performance & Design',
      description: 'Crafting responsive, mobile-first interfaces with smooth animations and accessibility.',
    },
    {
      icon: <Globe2 className="text-blue-500" size={20} />,
      title: 'Location & Availability',
      description: 'Based in Kombolcha, Ethiopia — fully available for remote roles and freelance collaborations.',
    },
  ]

  return (
    <section id="about" className="py-20 px-4 bg-gray-50/70 dark:bg-gray-800/40">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-3">
            About <span className="text-gradient">Me</span>
          </h2>

          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: '80px' } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-12 rounded-full"
          />

          <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-center">
            {/* Developer Highlights Card (Replaces duplicate portrait) */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="relative p-6 sm:p-8 rounded-2xl bg-white dark:bg-gray-800 shadow-xl border border-gray-100 dark:border-gray-700/80"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                Engineering Focus & Strengths
              </h3>

              <div className="space-y-5">
                {highlights.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 15 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 + idx * 0.1 }}
                    className="flex items-start gap-4 p-3 rounded-xl bg-gray-50 dark:bg-gray-700/40 hover:bg-gray-100 dark:hover:bg-gray-700/70 transition-colors"
                  >
                    <div className="p-2 rounded-lg bg-white dark:bg-gray-800 shadow-sm shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 dark:text-white text-sm sm:text-base">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-gray-100 dark:border-gray-700/80 flex items-center justify-between text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                <span className="flex items-center gap-1.5 font-medium text-green-600 dark:text-green-400">
                  <CheckCircle2 size={16} /> Open to Work
                </span>
                <span>Fast Learner • Clean Code</span>
              </div>
            </motion.div>

            {/* Bio Content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="space-y-6 text-center md:text-left"
            >
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                I am a web developer specializing in creating modern, functional, and visually engaging digital
                products. I combine engineering best practices with intuitive design to transform concepts into
                responsive, user-friendly applications that scale.
              </p>

              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                My approach balances clean code, seamless interactions, and high performance. Whether building 
                robust backend services or interactive user interfaces, I focus on delivering real value for 
                users and businesses alike.
              </p>

              <div className="pt-2">
                <motion.a
                  href="#contact"
                  aria-label="Contact Hafiz Bekele"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  <Mail size={18} />
                  Get in Touch
                </motion.a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
