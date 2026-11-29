import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProblemSection from './components/ProblemSection'
import IntroducingNuma from './components/IntroducingNuma'
import HowItWorks from './components/HowItWorks'
import FeaturesSection from './components/FeaturesSection'
import NumaExperience from './components/NumaExperience'
import AboutSection from './components/AboutSection'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import './App.css'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <IntroducingNuma />
        <HowItWorks />
        <FeaturesSection />
        <NumaExperience />
        <AboutSection />
        <FinalCTA />
        <Footer />
      </main>
    </>
  )
}
