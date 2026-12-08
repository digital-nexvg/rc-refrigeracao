import { ArrowUpRight, Wrench } from 'lucide-react'
import { ContactLink, WhatsAppIcon } from './Contact'

export function Maintenance() {
  return (
    <section className="section maintenance" id="manutencao">
      <div className="container maintenance-grid">
        <div className="maintenance-image">
          <img src={`${import.meta.env.BASE_URL}images/manutencao.jpg`} alt="Manutenção de um equipamento de ar-condicionado" loading="lazy" />
          <span><Wrench size={19} /> SERVIÇO TÉCNICO</span>
        </div>
        <div className="maintenance-copy">
          <span className="section-label"><b>02</b> MANUTENÇÃO</span>
          <h2>Seu ar-condicionado precisa de <em>atenção?</em></h2>
          <p>Além da compra de aparelhos, a RC Refrigeração oferece serviço técnico de manutenção de ar-condicionado.</p>
          <p>Conte para nossa equipe o que seu aparelho precisa e saiba mais sobre o atendimento.</p>
          <ContactLink className="button button-amber button-large" location="secao_manutencao" intent="manutencao"><WhatsAppIcon size={19} /> Falar sobre manutenção <ArrowUpRight size={17} /></ContactLink>
        </div>
      </div>
    </section>
  )
}
