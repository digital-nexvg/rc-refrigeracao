import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { ContactLink, WhatsAppIcon } from './Contact'

const steps = [
  { title: 'Entre em contato', text: 'Envie uma mensagem pelo WhatsApp informando o modelo e as condições do seu aparelho.' },
  { title: 'Receba uma avaliação', text: 'Nossa equipe analisa as informações e apresenta uma proposta de negociação.' },
  { title: 'Finalize a negociação', text: 'Com a proposta aceita, combinamos os detalhes e realizamos o pagamento na hora.' },
]

export function HowItWorks() {
  return (
    <section className="section process" id="como-funciona">
      <div className="container">
        <div className="process-heading"><div><span className="section-label"><b>04</b> COMO FUNCIONA A COMPRA</span><h2>Venda seu aparelho em <em>apenas 3 etapas.</em></h2></div><p>Simples assim. Você entra em contato e nós cuidamos do restante da negociação.</p></div>
        <div className="steps">{steps.map((step, index) => <article className="step" key={step.title}><div className="step-top"><span>0{index + 1}</span>{index < 2 && <ArrowRight size={19} />}</div><h3>{step.title}</h3><p>{step.text}</p></article>)}</div>
        <ContactLink className="button button-amber button-large" location="como_funciona"><WhatsAppIcon size={19} /> Quero fazer uma avaliação <ArrowUpRight size={17} /></ContactLink>
      </div>
    </section>
  )
}
