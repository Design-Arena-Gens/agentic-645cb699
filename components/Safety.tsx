'use client'

import { motion } from 'framer-motion'

const principles = [
  {
    icon: '🛡️',
    title: 'Safety First',
    description: 'Every model undergoes rigorous safety testing before deployment.',
  },
  {
    icon: '🤝',
    title: 'Human Alignment',
    description: 'We ensure AI systems align with human values and intentions.',
  },
  {
    icon: '🔍',
    title: 'Transparency',
    description: 'Open communication about capabilities, limitations, and risks.',
  },
  {
    icon: '⚖️',
    title: 'Responsible Development',
    description: 'Ethical considerations guide every stage of our research.',
  },
]

export default function Safety() {
  return (
    <section id="safety" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Building AI <span className="gradient-text">safely</span>
          </h2>
          <p className="text-xl text-openai-muted max-w-3xl mx-auto">
            Safety isn't an afterthought—it's fundamental to everything we do. We're committed to developing AI that's beneficial and secure.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {principles.map((principle, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="text-6xl mb-4 inline-block"
              >
                {principle.icon}
              </motion.div>
              <h3 className="text-xl font-semibold mb-3">{principle.title}</h3>
              <p className="text-openai-muted text-sm leading-relaxed">{principle.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass rounded-3xl p-12 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-openai-primary/10 rounded-full blur-[100px]" />
          <div className="relative z-10">
            <div className="max-w-3xl">
              <h3 className="text-3xl font-bold mb-6">Our safety commitment</h3>
              <p className="text-openai-muted mb-6 leading-relaxed">
                We invest heavily in AI safety research, red teaming, and external audits. Our models are trained with safety constraints, and we actively work with researchers, policymakers, and the public to ensure responsible deployment.
              </p>
              <div className="grid md:grid-cols-3 gap-8 mt-8">
                <div>
                  <div className="text-4xl font-bold text-openai-primary mb-2">100+</div>
                  <div className="text-sm text-openai-muted">Safety researchers</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-openai-primary mb-2">10K+</div>
                  <div className="text-sm text-openai-muted">Safety test cases</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-openai-primary mb-2">24/7</div>
                  <div className="text-sm text-openai-muted">Monitoring systems</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
