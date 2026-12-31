import { useState } from 'react'
import { Projects, Services } from '@/components/Portfolio'
import { About } from '@/components/About'
import { Contact } from '@/components/Contact'
import { Education } from '@/components/Education'
import { Experience } from '@/components/Experience'
import { Footer } from '@/components/Footer'
import { Hero } from '@/components/Hero'
import { Languages } from '@/components/Languages'
import { Navbar } from '@/components/Navbar'
import { Skills } from '@/components/Skills'

function App() {
  const [service, setService] = useState(0)
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-sand-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950"
      >
        Skip to content
      </a>

      <Navbar />
      <main id="main">
        <Hero />
        <Projects />
        <Services onChoose={setService} />
        <About />
        <Experience />
        <Skills />
        <Education />
        <Languages />
        <Contact service={service} setService={setService} />
      </main>
      <Footer />
    </>
  )
}

export default App