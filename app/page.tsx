'use client'

import Navigation from '@/components/Navigation'
import Hero3D from '@/components/Hero3D'
import Projects from '@/components/Projects'
import About from '@/components/About'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero3D />
      <Projects />
      <About />
      <Contact />
      <Footer />
    </main>
  )
}
