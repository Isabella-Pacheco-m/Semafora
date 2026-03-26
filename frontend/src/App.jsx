import Navbar        from './components/Navbar'
import Hero          from './components/Hero'
import Marquee       from './components/Marquee'
import Stats         from './components/Stats'
import Semaforo      from './components/Semaforo'
import Differentiators from './components/Differentiators'
import Plans         from './components/Plans'
import ContactForm   from './components/ContactForm'
import Footer        from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-bg-page font-sans">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Semaforo />
        <Differentiators />
        <Plans />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}
