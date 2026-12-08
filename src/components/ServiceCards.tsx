import { ArrowUpRight, Check, Clock3, Wrench } from 'lucide-react'

const services = [
  { number: '01', title: 'Ar-condicionado usado', description: 'Compramos aparelhos usados que ainda estão funcionando, oferecendo uma negociação prática e transparente.', image: `${import.meta.env.BASE_URL}images/aparelho-parede.jpg`, alt: 'Aparelho de ar-condicionado instalado em uma parede', Icon: Check },
  { number: '02', title: 'Aparelhos parados', description: 'Tem um equipamento guardado ou sem utilização? Avaliamos aparelhos antigos e parados.', image: `${import.meta.env.BASE_URL}images/condensadoras.jpg`, alt: 'Unidades condensadoras de ar-condicionado', Icon: Clock3 },
  { number: '03', title: 'Aparelhos quebrados', description: 'Compramos aparelhos com defeitos técnicos, problemas de funcionamento ou que não ligam.', image: `${import.meta.env.BASE_URL}images/aparelho-externo.jpg`, alt: 'Unidade externa de ar-condicionado em uma fachada', Icon: Wrench },
]

export function ServiceCards() {
  return (
    <section className="section services" id="o-que-compramos">
      <div className="container">
        <div className="section-heading heading-split">
          <div><span className="section-label"><b>01</b> O QUE COMPRAMOS</span><h2>Seu ar-condicionado pode ter valor, <em>mesmo sem funcionar.</em></h2></div>
          <p>Compramos diferentes tipos de aparelhos, oferecendo praticidade para quem deseja liberar espaço e negociar equipamentos sem utilização.</p>
        </div>
        <div className="service-grid">
          {services.map(({ number, title, description, image, alt, Icon }) => (
            <article className="service-card" key={number}>
              <div className="service-image"><img src={image} alt={alt} loading="lazy" /><span className="card-number">{number} / 03</span></div>
              <div className="service-content">
                <div className="service-title"><span className="service-icon"><Icon size={20} /></span><ArrowUpRight className="service-arrow" size={19} /></div>
                <h3>{title}</h3><p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
