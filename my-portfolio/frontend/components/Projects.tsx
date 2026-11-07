'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import ProjectCard from './ProjectCard'

interface Project {
  _id: string
  title: string
  description: string
  image: string
  tags: string[]
  liveLink?: string
  githubLink?: string
}

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('All')

  // Fallback projects if backend is temporarily unreachable
  const fallbackProjects: Project[] = [
    {
      _id: '1',
      title: 'E-commerce Platform',
      description: 'A full-featured online shopping platform with cart management, checkout flows, and payment integration.',
      image: '/images/projects/ecommerce.svg',
      tags: ['React', 'Node.js', 'SQLite', 'Stripe'],
      liveLink: '',
      githubLink: '',
    },
    {
      _id: '2',
      title: 'Food Delivery App',
      description: 'Real-time food ordering and delivery system with restaurant catalog and live order tracking.',
      image: '/images/projects/food-delivery.svg',
      tags: ['React', 'Express', 'Socket.io', 'SQLite'],
      liveLink: '',
      githubLink: '',
    },
    {
      _id: '3',
      title: 'Coffee House Experience',
      description: 'Modern, high-performance website for an artisanal coffee roaster with interactive menu and reservations.',
      image: '/images/projects/coffee-shop.svg',
      tags: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
      liveLink: '',
      githubLink: '',
    },
    {
      _id: '4',
      title: 'School Management Portal',
      description: 'Comprehensive administrative dashboard for managing students, courses, grades, and teacher rosters.',
      image: '/images/projects/school-portal.svg',
      tags: ['React', 'Node.js', 'SQLite'],
      liveLink: '',
      githubLink: '',
    },
    {
      _id: '5',
      title: 'Digital Bookstore',
      description: 'Online bookstore featuring faceted search, customer reviews, sample previews, and user wishlists.',
      image: '/images/projects/bookstore.svg',
      tags: ['React', 'SQLite', 'REST API'],
      liveLink: '',
      githubLink: '',
    },
  ]

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'
        const response = await fetch(`${apiUrl}/api/projects`)
        const data = await response.json()

        if (data.success && data.data && data.data.length > 0) {
          const imageMap: Record<string, string> = {
            'e-commerce': '/images/projects/ecommerce.svg',
            'food': '/images/projects/food-delivery.svg',
            'coffee': '/images/projects/coffee-shop.svg',
            'school': '/images/projects/school-portal.svg',
            'book': '/images/projects/bookstore.svg',
          }

          const enhanced = data.data.map((p: Project) => {
            if (!p.image || !p.image.startsWith('/')) {
              const lowerTitle = (p.title || '').toLowerCase()
              const matchedKey = Object.keys(imageMap).find((k) => lowerTitle.includes(k))
              return { ...p, image: matchedKey ? imageMap[matchedKey] : '/images/projects/ecommerce.svg' }
            }
            return p
          })
          setProjects(enhanced)
        } else {
          setProjects(fallbackProjects)
        }
      } catch (error) {
        setProjects(fallbackProjects)
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  const categories = ['All', 'Full-Stack', 'Frontend', 'Backend & APIs']

  const filteredProjects = projects.filter((project) => {
    if (selectedCategory === 'All') return true
    const tagsLower = project.tags.map((t) => t.toLowerCase())
    const titleLower = project.title.toLowerCase()

    if (selectedCategory === 'Full-Stack') {
      return (
        (tagsLower.includes('react') || tagsLower.includes('next.js')) &&
        (tagsLower.includes('node.js') || tagsLower.includes('sqlite') || tagsLower.includes('mysql') || tagsLower.includes('mongodb') || tagsLower.includes('express'))
      )
    }

    if (selectedCategory === 'Frontend') {
      return (
        tagsLower.includes('next.js') ||
        tagsLower.includes('tailwind css') ||
        tagsLower.includes('framer motion') ||
        tagsLower.includes('react')
      )
    }

    if (selectedCategory === 'Backend & APIs') {
      return (
        tagsLower.includes('node.js') ||
        tagsLower.includes('express') ||
        tagsLower.includes('sqlite') ||
        tagsLower.includes('mysql') ||
        tagsLower.includes('mongodb') ||
        tagsLower.includes('rest api') ||
        tagsLower.includes('socket.io') ||
        titleLower.includes('management')
      )
    }

    return true
  })

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50/70 dark:bg-gray-800/40">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-3">
            Featured <span className="text-gradient">Projects</span>
          </h2>

          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: '80px' } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6 rounded-full"
          />

          <p className="text-center text-gray-600 dark:text-gray-300 max-w-xl mx-auto mb-10 text-sm sm:text-base leading-relaxed">
            A selection of modern web applications showcasing full-stack capabilities, clean UI/UX, and robust API development.
          </p>

          {/* Interactive Category Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-md'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200/80 dark:border-gray-700 shadow-xs'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
              <div className="col-span-full text-center py-16">
                <div className="inline-block animate-spin rounded-full h-10 w-10 border-3 border-primary border-t-transparent" />
                <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">Loading projects...</p>
              </div>
            ) : filteredProjects.length === 0 ? (
              <div className="col-span-full text-center py-12 text-gray-500 dark:text-gray-400 text-sm">
                No projects found in this category.
              </div>
            ) : (
              filteredProjects.map((project, index) => (
                <ProjectCard key={project._id} {...project} index={index} />
              ))
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
