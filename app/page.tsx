'use client'

import { motion } from 'framer-motion'
import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import Products from '@/components/Products'
import Research from '@/components/Research'
import Safety from '@/components/Safety'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="grid-bg fixed inset-0 z-0" />
      <div className="relative z-10">
        <Navigation />
        <Hero />
        <Features />
        <Products />
        <Research />
        <Safety />
        <CTA />
        <Footer />
      </div>
    </main>
  )
}
