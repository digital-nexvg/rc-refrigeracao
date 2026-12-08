import { useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ServiceCards } from './components/ServiceCards'
import { Maintenance } from './components/Maintenance'
import { Benefits } from './components/Benefits'
import { HowItWorks } from './components/HowItWorks'
import { ServiceArea } from './components/ServiceArea'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'
import { WhatsAppFloat } from './components/WhatsAppFloat'
import { ContactContext } from './components/contact-context'
import './App.css'

function App() {
  const [notice, setNotice] = useState(false)

  return (
    <ContactContext.Provider value={() => setNotice(true)}>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <ServiceCards />
        <Maintenance />
        <Benefits />
        <HowItWorks />
        <ServiceArea />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppFloat />
      {notice && (
        <div className="contact-notice" role="alert">
          <span>O WhatsApp ainda não foi configurado.</span>
          <button type="button" onClick={() => setNotice(false)} aria-label="Fechar aviso">×</button>
        </div>
      )}
    </ContactContext.Provider>
  )
}

export default App
