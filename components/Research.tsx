'use client'

import { motion } from 'framer-motion'

const papers = [
  {
    title: 'GPT-5: Language Models are Reasoning Engines',
    date: 'January 2025',
    category: 'Language Models',
    description: 'A breakthrough in multi-step reasoning and problem-solving capabilities.',
  },
  {
    title: 'Constitutional AI: Harmlessness from Human Feedback',
    date: 'December 2024',
    category: 'Safety',
    description: 'Novel approaches to ensuring AI systems remain helpful, harmless, and honest.',
  },
  {
    title: 'Efficient Attention: Scaling to Million Token Contexts',
    date: 'November 2024',
    category: 'Architecture',
    description: 'New attention mechanisms enabling unprecedented context windows.',
  },
]

export default function Research() {
  return (
    <section id="research" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Pioneering <span className="gradient-text">AI research</span>
          </h2>
          <p className="text-xl text-openai-muted max-w-3xl mx-auto">
            We publish our findings to advance the entire field and ensure AI development benefits humanity.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {papers.map((paper, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass rounded-2xl p-8 cursor-pointer hover:border-openai-primary/50 transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-openai-primary/20 text-openai-primary text-xs font-medium rounded-full">
                  {paper.category}
                </span>
                <span className="text-xs text-openai-muted">{paper.date}</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">{paper.title}</h3>
              <p className="text-openai-muted text-sm leading-relaxed">{paper.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass rounded-3xl p-12 text-center"
        >
          <h3 className="text-3xl font-bold mb-4">Join our research team</h3>
          <p className="text-openai-muted mb-8 max-w-2xl mx-auto">
            We're looking for exceptional researchers, engineers, and thinkers to help us build safe AGI.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-openai-primary hover:bg-openai-dark text-white rounded-full font-semibold transition-colors"
          >
            View open positions
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
