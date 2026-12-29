
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import ProblemSolving from './sections/ProblemSolving'
import Achievements from './sections/Achievements'
import Contact from './sections/Contact'
import Footer from './components/Footer'
import ProjectCaseStudies from './sections/ProjectCaseStudies'

function App() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Navbar />

      <Hero />

      <About />

      <Skills />

      <Projects />
      
      <ProjectCaseStudies />
      
      <ProblemSolving />

      <Achievements />

      <Contact />

      <Footer />
    </main>
  )
}

export default App
