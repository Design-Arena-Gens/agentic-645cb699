'use client'

import { motion } from 'framer-motion'

const footerSections = [
  {
    title: 'Products',
    links: ['ChatGPT', 'GPT-4', 'DALL·E', 'API', 'Enterprise'],
  },
  {
    title: 'Research',
    links: ['Overview', 'Publications', 'Safety', 'Careers'],
  },
  {
    title: 'Company',
    links: ['About', 'Blog', 'Careers', 'Charter', 'Security'],
  },
  {
    title: 'Resources',
    links: ['Documentation', 'Community', 'Support', 'Terms', 'Privacy'],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-1">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 mb-6"
            >
              <div className="w-10 h-10 bg-openai-primary rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">O</span>
              </div>
              <span className="text-xl font-semibold">OpenAI</span>
            </motion.div>
            <p className="text-openai-muted text-sm mb-6">
              Creating safe AGI that benefits all of humanity.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'LinkedIn', 'GitHub', 'YouTube'].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  whileHover={{ scale: 1.2, color: '#10a37f' }}
                  className="w-10 h-10 glass rounded-lg flex items-center justify-center text-openai-muted hover:text-openai-primary transition-colors"
                >
                  <span className="text-xs font-medium">{social[0]}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 5, color: '#10a37f' }}
                      className="text-openai-muted hover:text-openai-primary text-sm transition-colors inline-block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-openai-muted text-sm">
            © 2025 OpenAI. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <motion.a
              href="#"
              whileHover={{ color: '#10a37f' }}
              className="text-openai-muted hover:text-openai-primary transition-colors"
            >
              Terms of Service
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ color: '#10a37f' }}
              className="text-openai-muted hover:text-openai-primary transition-colors"
            >
              Privacy Policy
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  )
}
