import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from './Hero'
import About from './About'
import Projects from './Projects'
import Contact from './Contact'


export default function Home() {
  const location = useLocation()

  useEffect(() => {
    const id = location.pathname === '/' ? 'home' : location.pathname.slice(1)
    const section = document.getElementById(id)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }, [location])

  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Contact />
    </>
  )
}