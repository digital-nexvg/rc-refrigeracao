import { ArrowUpRight, MapPin } from 'lucide-react'

export function ServiceArea() {
  return (
    <section className="section area">
      <div className="container area-grid">
        <div className="area-visual"><div className="area-grid-lines" /><span className="area-coordinate">REGIÃO DOS LAGOS &nbsp; / &nbsp; RJ</span><div className="area-pin"><MapPin size={35} strokeWidth={1.4} /></div><div className="area-place"><small>NOSSA LOCALIZAÇÃO DE REFERÊNCIA</small><strong>Cabo Frio <span>— RJ</span></strong></div><ArrowUpRight className="area-corner" /></div>
        <div className="area-copy"><span className="section-label"><b>05</b> ONDE ATENDEMOS</span><h2>Atendimento em Cabo Frio e <em>Região dos Lagos.</em></h2><p>A RC Refrigeração atua na Região dos Lagos, no Rio de Janeiro, na compra de aparelhos de ar-condicionado usados, parados ou com defeito e no serviço técnico de manutenção.</p><div className="location-line"><MapPin size={19} /><span><small>LOCALIZAÇÃO DE REFERÊNCIA</small><strong>Cabo Frio – RJ</strong></span></div></div>
      </div>
    </section>
  )
}
