'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-2 glass rounded-full text-sm font-medium text-openai-primary mb-8">
            Introducing GPT-5 Preview
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-6xl md:text-8xl font-bold mb-8 leading-tight"
        >
          Creating safe AGI that
          <br />
          <span className="gradient-text">benefits all humanity</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-openai-muted max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          We're building artificial intelligence that is safe, beneficial, and accessible to everyone.
          Our mission is to ensure AGI helps humanity thrive.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-openai-primary hover:bg-openai-dark text-white rounded-full text-lg font-semibold transition-colors w-full sm:w-auto"
          >
            Try ChatGPT
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 glass hover:bg-white/5 text-white rounded-full text-lg font-semibold transition-colors w-full sm:w-auto"
          >
            Explore our research
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-20"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-openai-primary/20 blur-[100px] rounded-full" />
            <div className="relative glass rounded-3xl p-8 max-w-4xl mx-auto">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-10 h-10 bg-openai-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-openai-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <div className="flex-1 text-left">
                  <p className="text-openai-muted mb-2 text-sm">You:</p>
                  <p className="text-white">Write a function that calculates the Fibonacci sequence</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-openai-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">AI</span>
                </div>
                <div className="flex-1 text-left">
                  <p className="text-openai-muted mb-2 text-sm">ChatGPT:</p>
                  <div className="bg-black/30 rounded-lg p-4 font-mono text-sm">
                    <code className="text-openai-primary">def fibonacci(n):</code><br />
                    <code className="text-white ml-4">if n &lt;= 1: return n</code><br />
                    <code className="text-white ml-4">return fibonacci(n-1) + fibonacci(n-2)</code>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
