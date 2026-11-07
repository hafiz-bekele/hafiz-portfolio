'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Mail, Linkedin, Github, Send, MapPin, Clock } from 'lucide-react'

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null
    message: string
  }>({ type: null, message: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus({ type: null, message: '' })

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setSubmitStatus({
          type: 'success',
          message: data.message || 'Message sent successfully! I will get back to you soon.',
        })
        setFormData({ name: '', email: '', message: '' })
      } else {
        const errorMsg =
          data.errors && Array.isArray(data.errors)
            ? data.errors.map((err: { msg: string }) => err.msg).join('; ')
            : data.message || 'Failed to send message. Please verify your input and try again.'

        setSubmitStatus({
          type: 'error',
          message: errorMsg,
        })
      }
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: 'Network error. Please check your connection and try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const emailAddress = process.env.NEXT_PUBLIC_EMAIL || 'hafizbekele434@gmail.com'
  const linkedinUrl = process.env.NEXT_PUBLIC_LINKEDIN || 'https://linkedin.com'
  const githubUrl = process.env.NEXT_PUBLIC_GITHUB || 'https://github.com'

  const socialLinks = [
    {
      name: 'Email Hafiz Bekele',
      icon: <Mail size={22} />,
      href: `mailto:${emailAddress}`,
      color: 'hover:text-primary dark:hover:text-primary',
    },
    {
      name: 'LinkedIn Profile',
      icon: <Linkedin size={22} />,
      href: linkedinUrl,
      color: 'hover:text-blue-600',
    },
    {
      name: 'GitHub Profile',
      icon: <Github size={22} />,
      href: githubUrl,
      color: 'hover:text-gray-900 dark:hover:text-white',
    },
  ]

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-3">
            Get In <span className="text-gradient">Touch</span>
          </h2>

          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: '80px' } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6 rounded-full"
          />

          <p className="text-center text-gray-600 dark:text-gray-300 mb-14 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Interested in working together or have an opportunity in mind? Send me a message or connect via social platforms.
          </p>

          <div className="grid md:grid-cols-2 gap-10 md:gap-14">
            {/* Contact Info & Channels */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-xl sm:text-2xl font-bold mb-5 text-gray-900 dark:text-white">
                  Direct Contact
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3.5 text-gray-600 dark:text-gray-300">
                    <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                      <Mail size={20} />
                    </div>
                    <a
                      href={`mailto:${emailAddress}`}
                      className="text-sm sm:text-base hover:text-primary transition-colors font-medium"
                    >
                      {emailAddress}
                    </a>
                  </div>

                  <div className="flex items-center gap-3.5 text-gray-600 dark:text-gray-300">
                    <div className="p-2.5 rounded-lg bg-secondary/10 text-secondary">
                      <MapPin size={20} />
                    </div>
                    <span className="text-sm sm:text-base font-medium">Kombolcha, Ethiopia (Remote Worldwide)</span>
                  </div>

                  <div className="flex items-center gap-3.5 text-gray-600 dark:text-gray-300">
                    <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-500">
                      <Clock size={20} />
                    </div>
                    <span className="text-sm sm:text-base font-medium">Fast Response • Available Mon – Fri</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                  Connect & Networks
                </h3>
                <div className="flex gap-3">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      initial={{ opacity: 0, y: 15 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      whileHover={{ scale: 1.1, y: -4 }}
                      whileTap={{ scale: 0.95 }}
                      className={`p-3.5 bg-gray-100 dark:bg-gray-800 rounded-xl text-gray-600 dark:text-gray-300 ${social.color} transition-all shadow-sm border border-gray-200/50 dark:border-gray-700/50`}
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.form
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              onSubmit={handleSubmit}
              className="space-y-5 p-6 sm:p-8 rounded-2xl bg-white dark:bg-gray-800 shadow-xl border border-gray-100 dark:border-gray-700/80"
            >
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium mb-1.5 text-gray-700 dark:text-gray-300">
                  Your Name
                </label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                  placeholder="e.g. Alex Smith"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium mb-1.5 text-gray-700 dark:text-gray-300">
                  Your Email
                </label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                  placeholder="alex@example.com"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium mb-1.5 text-gray-700 dark:text-gray-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none text-sm"
                  placeholder="Tell me about your project, timeline, or inquiry..."
                />
              </div>

              {submitStatus.type && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                  aria-live="polite"
                  className={`p-3.5 rounded-lg text-sm font-medium ${
                    submitStatus.type === 'success'
                      ? 'bg-green-50 dark:bg-green-950/40 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-900'
                      : 'bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-900'
                  }`}
                >
                  {submitStatus.message}
                </motion.div>
              )}

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.01 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                className={`w-full px-8 py-3.5 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all text-sm ${
                  isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                }`}
              >
                <Send size={18} />
                {isSubmitting ? 'Sending Message...' : 'Send Message'}
              </motion.button>
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
