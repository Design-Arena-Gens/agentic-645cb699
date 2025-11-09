'use client'

import { motion } from 'framer-motion'

const products = [
  {
    name: 'ChatGPT',
    description: 'The most advanced conversational AI. Get instant answers, generate content, and solve complex problems.',
    gradient: 'from-green-500/20 to-teal-500/20',
    features: ['Natural conversations', 'Code generation', 'Real-time web search'],
  },
  {
    name: 'GPT-4',
    description: 'Our most capable model. Exceptional reasoning, creativity, and understanding for enterprise applications.',
    gradient: 'from-purple-500/20 to-pink-500/20',
    features: ['Advanced reasoning', 'Vision capabilities', 'Extended context'],
  },
  {
    name: 'DALL·E 3',
    description: 'Create stunning images from text descriptions with unprecedented quality and control.',
    gradient: 'from-orange-500/20 to-red-500/20',
    features: ['Photorealistic images', 'Artistic styles', 'Brand consistency'],
  },
  {
    name: 'API Platform',
    description: 'Integrate OpenAI models into your applications with our flexible, scalable API.',
    gradient: 'from-blue-500/20 to-cyan-500/20',
    features: ['99.9% uptime', 'Global CDN', 'Enterprise support'],
  },
]

export default function Products() {
  return (
    <section id="products" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Products built for <span className="gradient-text">the future</span>
          </h2>
          <p className="text-xl text-openai-muted max-w-3xl mx-auto">
            From individuals to enterprises, our suite of products empowers everyone to harness AI.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="glass rounded-3xl p-8 relative overflow-hidden group cursor-pointer"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-4">{product.name}</h3>
                <p className="text-openai-muted mb-6 leading-relaxed">{product.description}</p>
                <div className="space-y-3">
                  {product.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-openai-primary" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-8 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-full text-sm font-medium transition-colors"
                >
                  Learn more →
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
