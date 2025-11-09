'use client'

import { motion } from 'framer-motion'

export default function CTA() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-openai-primary/20 via-transparent to-transparent" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-openai-primary/10 rounded-full blur-[150px]" />

          <div className="relative z-10">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-20 h-20 bg-openai-primary rounded-3xl mx-auto mb-8 flex items-center justify-center transform rotate-12"
            >
              <span className="text-4xl">✨</span>
            </motion.div>

            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Ready to experience the future?
            </h2>
            <p className="text-xl text-openai-muted mb-10 max-w-2xl mx-auto">
              Join millions of users and developers already building with OpenAI. Start creating today.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-openai-primary hover:bg-openai-dark text-white rounded-full text-lg font-semibold transition-colors w-full sm:w-auto shadow-xl shadow-openai-primary/20"
              >
                Get started free
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-white/10 hover:bg-white/20 text-white rounded-full text-lg font-semibold transition-colors w-full sm:w-auto"
              >
                Contact sales
              </motion.button>
            </div>

            <p className="text-sm text-openai-muted mt-8">
              No credit card required • Free tier available • Enterprise pricing available
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
