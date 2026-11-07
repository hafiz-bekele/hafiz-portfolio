'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, Code } from 'lucide-react'
import Image from 'next/image'

interface ProjectCardProps {
  title: string
  description: string
  image: string
  tags: string[]
  liveLink?: string
  githubLink?: string
  index: number
}

export default function ProjectCard({
  title,
  description,
  image,
  tags,
  liveLink,
  githubLink,
  index,
}: ProjectCardProps) {
  const hasRealImage = image && (image.startsWith('/') || image.startsWith('http'))
  const hasLiveDemo = liveLink && liveLink !== '#'
  const hasGithub = githubLink && githubLink !== '#'

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="group relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700/80 flex flex-col h-full"
    >
      {/* Visual Header / Preview */}
      <div className="relative h-56 sm:h-60 bg-gradient-to-br from-primary/10 via-secondary/10 to-gray-100 dark:to-gray-900 overflow-hidden">
        {hasRealImage ? (
          <Image
            src={image}
            alt={`Preview screenshot of ${title}`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <span className="text-5xl sm:text-6xl mb-2 drop-shadow-sm select-none" role="img" aria-label={title}>
              {image || '💻'}
            </span>
            <span className="text-xs uppercase tracking-wider font-semibold text-gray-500 dark:text-gray-400">
              Interactive Project
            </span>
          </div>
        )}

        {/* Desktop Quick Actions Overlay */}
        <div className="absolute inset-0 bg-gray-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:flex items-center justify-center gap-4">
          {hasLiveDemo && (
            <motion.a
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live preview for ${title}`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-white text-gray-900 rounded-full shadow-lg hover:bg-primary hover:text-white transition-colors"
            >
              <ExternalLink size={20} />
            </motion.a>
          )}
          {hasGithub && (
            <motion.a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View GitHub repository for ${title}`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-white text-gray-900 rounded-full shadow-lg hover:bg-primary hover:text-white transition-colors"
            >
              <Github size={20} />
            </motion.a>
          )}
        </div>
      </div>

      {/* Project Details */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl sm:text-2xl font-bold mb-2.5 text-gray-900 dark:text-white group-hover:text-primary transition-colors">
          {title}
        </h3>

        <p className="text-sm text-gray-600 dark:text-gray-300 mb-5 leading-relaxed line-clamp-3">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
          {(tags || []).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-700/60 text-gray-700 dark:text-gray-300 rounded-md border border-gray-200/60 dark:border-gray-600/50"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Buttons (Visible and accessible on both mobile and desktop) */}
        <div className="pt-4 border-t border-gray-100 dark:border-gray-700/80 flex items-center justify-between gap-3 text-sm">
          {hasLiveDemo ? (
            <a
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View live demo for ${title}`}
              className="inline-flex items-center gap-1.5 font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              <ExternalLink size={16} /> Live Demo
            </a>
          ) : (
            <span className="text-xs text-gray-400 dark:text-gray-500 font-medium flex items-center gap-1">
              <Code size={14} /> Full-Stack App
            </span>
          )}

          {hasGithub ? (
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View source code for ${title} on GitHub`}
              className="inline-flex items-center gap-1.5 font-medium text-gray-700 dark:text-gray-300 hover:text-primary transition-colors"
            >
              <Github size={16} /> Source Code
            </a>
          ) : (
            <a
              href={process.env.NEXT_PUBLIC_GITHUB || 'https://github.com'}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View GitHub profile for ${title}`}
              className="inline-flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 hover:text-primary transition-colors"
            >
              <Github size={14} /> Repository
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
