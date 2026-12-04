import Hero from '../components/home/Hero.jsx'
import About from '../components/home/About.jsx'
import Projects from '../components/home/Projects.jsx'
import Experience from '../components/home/Experience.jsx'
import Skills from '../components/home/Skills.jsx'
import Education from '../components/home/Education.jsx'
import Resume from '../components/home/Resume.jsx'
import Contact from '../components/home/Contact.jsx'

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Skills />
      <Education />
      <Resume />
      <Contact />
    </>
  )
}
