import Nav from './components/Nav'
import Hero from './components/Hero'
import Vision from './components/Vision'
import Features from './components/Features'
import FarmGuide from './components/FarmGuide'
import Harvest from './components/Harvest'
import Gallery from './components/Gallery'
import Workflow from './components/Workflow'
import Epics from './components/Epics'
import { Sustainability, CTA, Footer } from './components/Closing'

export default function App() {
  return (
    <>
      <div className="bg-mesh" />
      <div className="bg-grid" />
      <Nav />
      <Hero />
      <Vision />
      <Features />
      <FarmGuide />
      <Harvest />
      <Gallery />
      <Workflow />
      <Epics />
      <Sustainability />
      <CTA />
      <Footer />
    </>
  )
}
