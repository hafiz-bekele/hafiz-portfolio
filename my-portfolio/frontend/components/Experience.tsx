'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Briefcase, GraduationCap, Calendar, MapPin, Building2 } from 'lucide-react'

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeTab, setActiveTab] = useState<'work' | 'education'>('work')

  const workExperience = [
    {
      role: 'Full-Stack Web Developer',
      company: 'Freelance & Contract',
      location: 'Remote',
      period: '2023 — Present',
      description:
        'Architecting and delivering responsive, production-ready web applications for clients. Implementing modern frontend interfaces in Next.js and React, integrated with secure Node.js APIs and relational databases.',
      highlights: [
        'Built full-stack single-page applications with sub-second page loads and fluid micro-interactions.',
        'Engineered modular REST APIs with input validation, rate limiting, and email notification pipelines.',
        'Implemented responsive, accessible mobile-first interfaces adhering to WCAG standards.',
      ],
      technologies: ['Next.js', 'React', 'TypeScript', 'Node.js', 'SQLite', 'Tailwind CSS'],
    },
    {
      role: 'Frontend & UI Developer',
      company: 'Independent Projects & Creative Work',
      location: 'Kombolcha, Ethiopia',
      period: '2022 — 2023',
      description:
        'Focused on interactive UI development, translating design mockups from Figma into clean, semantic, and high-performance code. Built custom components, animation systems, and responsive layouts.',
      highlights: [
        'Developed reusable component libraries with clean state management and responsive styling.',
        'Collaborated on visual brand identity, iconography, and responsive design systems.',
        'Optimized core web vitals, image assets, and client-side performance across viewports.',
      ],
      technologies: ['React', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Figma', 'Git / GitHub'],
    },
  ]

  const education = [
    {
      degree: 'Software Engineering & Web Systems',
      institution: 'Continuous Professional Learning & Practical Training',
      location: 'Ethiopia',
      period: '2021 — Present',
      description:
        'Intensive hands-on engineering focused on full-stack architecture, modern JavaScript frameworks, relational database modeling, and software engineering methodologies.',
      highlights: [
        'Full-Stack JavaScript & TypeScript development lifecycle.',
        'Relational & NoSQL database architecture, query optimization, and REST API design.',
        'Component-driven architecture and clean code principles.',
      ],
      technologies: ['Full-Stack Engineering', 'Data Structures', 'Database Design', 'System Architecture'],
    },
    {
      degree: 'UI/UX Design & Web Fundamentals',
      institution: 'Independent Studies & Design Mentorship',
      location: 'Remote',
      period: '2020 — 2021',
      description:
        'Deep dive into user experience design, typography, color theory, wireframing, and building accessible digital products that put user usability first.',
      highlights: [
        'User research, information architecture, and wireframing in Figma.',
        'Accessibility standards (WCAG 2.1) and responsive web design.',
      ],
      technologies: ['Figma', 'User Experience (UX)', 'Accessibility', 'Wireframing'],
    },
  ]

  const items = activeTab === 'work' ? workExperience : education

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-3">
            Career <span className="text-gradient">Journey</span>
          </h2>

          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: '80px' } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-10 rounded-full"
          />

          <p className="text-center text-gray-600 dark:text-gray-300 max-w-xl mx-auto mb-12 text-sm sm:text-base leading-relaxed">
            My professional path, key milestones, and ongoing commitment to mastering modern software engineering.
          </p>

          {/* Tab Switcher */}
          <div className="flex justify-center mb-14">
            <div className="inline-flex p-1.5 rounded-full bg-gray-100 dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700 shadow-inner">
              <button
                type="button"
                onClick={() => setActiveTab('work')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === 'work'
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-md'
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <Briefcase size={16} />
                Work Experience
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('education')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === 'education'
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-md'
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <GraduationCap size={16} />
                Education & Training
              </button>
            </div>
          </div>

          {/* Timeline */}
          <div className="relative border-l-2 border-primary/30 dark:border-primary/20 ml-4 sm:ml-8 md:ml-32 space-y-12">
            {items.map((item, index) => (
              <motion.div
                key={`${item.period}-${index}`}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + index * 0.15, duration: 0.5 }}
                className="relative pl-6 sm:pl-8 group"
              >
                {/* Timeline Dot Node */}
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white dark:bg-gray-900 border-4 border-primary group-hover:scale-125 group-hover:border-secondary transition-all" />

                {/* Card Container */}
                <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-gray-800 shadow-md hover:shadow-xl border border-gray-100 dark:border-gray-700/80 transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors">
                      {'role' in item ? item.role : item.degree}
                    </h3>

                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary w-fit">
                      <Calendar size={13} />
                      {item.period}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-4 font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <Building2 size={15} className="text-secondary" />
                      {'company' in item ? item.company : item.institution}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={15} className="text-blue-500" />
                      {item.location}
                    </span>
                  </div>

                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                    {item.description}
                  </p>

                  {/* Bullet Highlights */}
                  <ul className="space-y-1.5 mb-5 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                    {item.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technology Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-gray-100 dark:border-gray-700/60">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2.5 py-1 rounded-md bg-gray-50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 border border-gray-200/50 dark:border-gray-600/40 font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
