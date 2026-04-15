import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import Issues from './components/Issues'
import Features from './components/Features'
import Impact from './components/Impact'
import Download from './components/Download'
import Footer from './components/Footer'
import SplashScreen from './components/Splashscreen'

export default function App() {
  const [loading, setLoading] = useState(true) // 3. State to control splash screen visibility

  useEffect(() => {
    // 4. Timer to hide splash screen after 3 seconds
    const timer = setTimeout(() => {
      setLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    // 5. Only start the observer if NOT loading (so elements exist in DOM)
    if (!loading) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) e.target.classList.add('visible')
          })
        },
        { threshold: 0.12 }
      )
      document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el))
      return () => observer.disconnect()
    }
  }, [loading]) // Added loading as a dependency

  // 6. Conditional Rendering
  if (loading) {
    return <SplashScreen />
  }

  return (
    <>
      <Navbar />
      <Hero />
      <HowItWorks />
      <Issues />
      <Features />
      <Impact />
      <Download />
      <Footer />
    </>
  )
}