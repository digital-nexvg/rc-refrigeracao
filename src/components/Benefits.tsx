import { BadgeCheck, HandCoins, MessageCircleMore, Zap } from 'lucide-react'

const benefits = [
  { Icon: Zap, title: 'Atendimento rápido', text: 'Agilidade desde o primeiro contato.' },
  { Icon: BadgeCheck, title: 'Negociação justa', text: 'Avaliação transparente dos equipamentos.' },
  { Icon: HandCoins, title: 'Pagamento na hora', text: 'Praticidade na compra do seu aparelho.' },
  { Icon: MessageCircleMore, title: 'Experiência no ramo', text: '6 anos de experiência em refrigeração.' },
]

export function Benefits() {
  return (
    <section className="section benefits">
      <div className="container">
        <div className="section-heading heading-split">
          <div><span className="section-label"><b>03</b> POR QUE A RC</span><h2>Um atendimento simples, <em>rápido e seguro.</em></h2></div>
          <p>Seja para vender seu aparelho ou conversar sobre manutenção, prezamos por uma experiência clara e sem complicações.</p>
        </div>
        <div className="benefit-grid">{benefits.map(({ Icon, title, text }) => <article className="benefit" key={title}><span className="benefit-icon"><Icon size={24} strokeWidth={1.6} /></span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </div>
    </section>
  )
}
