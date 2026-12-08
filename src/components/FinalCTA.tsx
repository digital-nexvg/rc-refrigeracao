import { ArrowUpRight } from 'lucide-react'
import { ContactLink, WhatsAppIcon } from './Contact'

export function FinalCTA() {
  return (
    <section className="final-cta" id="contato">
      <div className="container final-inner">
        <div><span className="section-label light-label"><b>06</b> VAMOS CONVERSAR?</span><h2>Quer vender ou precisa de <em>manutenção?</em></h2><p>Seja para negociar um aparelho sem uso ou para conversar sobre manutenção, a RC Refrigeração está à disposição.</p></div>
        <div className="final-action"><ContactLink className="button button-amber button-large" location="cta_final" intent="geral"><WhatsAppIcon size={20} /> Falar com a RC Refrigeração <ArrowUpRight size={18} /></ContactLink><span>Uma conversa pode ser o primeiro passo.</span></div>
      </div>
    </section>
  )
}
