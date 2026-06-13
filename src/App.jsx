import React from 'react'

// Layout
import Navbar   from './components/Navbar'
import Footer   from './components/Footer'

// Sections
import Hero     from './components/Hero'
import StatsBar from './components/StatsBar'
import Services from './components/Services'
import Projects from './components/Projects'
import Process  from './components/Process'
import About    from './components/About'
import Contact  from './components/Contact'

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <StatsBar />
        <Services />
        <Projects />
        <Process />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
