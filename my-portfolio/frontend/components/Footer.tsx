'use client'

import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

export default function Footer() {
  const footerLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <footer className="py-10 px-4 bg-gray-50/80 dark:bg-gray-900 border-t border-gray-200/80 dark:border-gray-800">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center text-center space-y-4"
        >
          {/* Footer Quick Links */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-6 text-sm text-gray-600 dark:text-gray-400">
            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-primary dark:hover:text-primary transition-colors font-medium"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center justify-center gap-1.5 pt-2">
            Designed & built with <Heart size={15} className="text-red-500 fill-red-500" aria-hidden="true" /> by{' '}
            <span className="font-semibold text-gray-900 dark:text-white">Hafiz Bekele</span>
          </p>

          <p className="text-xs text-gray-500 dark:text-gray-400">
            © {new Date().getFullYear()} Hafiz Bekele. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
