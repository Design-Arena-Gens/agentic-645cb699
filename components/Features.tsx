'use client'

import { motion } from 'framer-motion'

const features = [
  {
    icon: '🧠',
    title: 'Advanced Reasoning',
    description: 'Our models can understand context, solve complex problems, and provide nuanced responses.',
  },
  {
    icon: '⚡',
    title: 'Lightning Fast',
    description: 'Get responses in milliseconds with our optimized inference infrastructure.',
  },
  {
    icon: '🔒',
    title: 'Enterprise Security',
    description: 'Bank-level encryption and compliance with SOC 2, GDPR, and industry standards.',
  },
  {
    icon: '🌍',
    title: 'Multilingual',
    description: 'Communicate naturally in over 80 languages with native-level understanding.',
  },
  {
    icon: '🎨',
    title: 'Creative & Analytical',
    description: 'From writing poetry to analyzing data, our AI excels at diverse tasks.',
  },
  {
    icon: '🔄',
    title: 'Continuous Learning',
    description: 'Regular updates ensure our models stay at the cutting edge of AI capability.',
  },
]

export default function Features() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Capabilities that <span className="gradient-text">redefine possible</span>
          </h2>
          <p className="text-xl text-openai-muted max-w-3xl mx-auto">
            Our AI models push the boundaries of what's achievable, delivering unprecedented performance across every dimension.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass rounded-2xl p-8 hover:border-openai-primary/50 transition-all cursor-pointer"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-openai-muted leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
