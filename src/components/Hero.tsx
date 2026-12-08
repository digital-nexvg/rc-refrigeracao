import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, BadgeCheck, Clock3, MapPin, Pause, Play } from 'lucide-react'
import { ContactLink, WhatsAppIcon } from './Contact'

export function Hero() {
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [inView, setInView] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const heroRef = useRef<HTMLElement>(null)
  const selling = slide === 0
  const playing = !paused && !reducedMotion && !hovered && !focused && inView

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(preference.matches)
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.1 })
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      if (!document.hidden) setSlide(current => current === 0 ? 1 : 0)
    }, 9000)
    return () => window.clearInterval(timer)
  }, [playing])

  return (
    <section
      ref={heroRef}
      className="hero"
      id="inicio"
      aria-label="Destaques"
      aria-roledescription="carrossel"
      onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true) }}
      onPointerLeave={event => { if (event.pointerType === 'mouse') setHovered(false) }}
      onFocus={() => setFocused(true)}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}
    >
      <div className="container hero-grid">
        <div className="hero-copy">
          <div aria-live={playing ? 'off' : 'polite'} aria-atomic="true" id="hero-slide">
            <div className="hero-slide-content" key={slide}>
            {selling ? (
              <>
                <div className="eyebrow"><span /> COMPRA DE AR-CONDICIONADO <i /> REGIÃO DOS LAGOS</div>
                <h1>Compramos seu ar-condicionado <em>usado, parado ou com defeito!</em></h1>
                <p className="hero-lead">Seu aparelho tem valor. Mesmo parado.</p>
                <p className="hero-description">Tem um aparelho sem uso? A RC Refrigeração compra equipamentos usados, antigos, quebrados ou que não estão funcionando.</p>
                <p className="hero-promise">Negociação justa, atendimento rápido e pagamento na hora.</p>
                <div className="hero-actions">
                  <ContactLink className="button button-amber button-large" location="hero"><WhatsAppIcon size={20} /> Quero vender meu ar-condicionado <ArrowUpRight size={17} /></ContactLink>
                  <a className="text-link" href="#o-que-compramos">Conheça nossos serviços <ArrowDown size={16} /></a>
                </div>
              </>
            ) : (
              <>
                <div className="eyebrow"><span /> SERVIÇO TÉCNICO <i /> REGIÃO DOS LAGOS</div>
                <h1>Manutenção para o seu <em>ar-condicionado.</em></h1>
                <p className="hero-lead">Conte com a experiência da RC Refrigeração.</p>
                <p className="hero-description">Precisa de manutenção no seu aparelho? Converse com nossa equipe e saiba mais sobre o serviço técnico.</p>
                <p className="hero-promise">Atendimento em Cabo Frio e Região dos Lagos.</p>
                <div className="hero-actions">
                  <ContactLink className="button button-amber button-large" location="hero_manutencao" intent="manutencao"><WhatsAppIcon size={20} /> Falar sobre manutenção <ArrowUpRight size={17} /></ContactLink>
                  <a className="text-link" href="#manutencao">Conheça o serviço <ArrowDown size={16} /></a>
                </div>
              </>
            )}
            </div>
          </div>
          <div className="hero-controls" aria-label="Navegação dos destaques">
            <div className="hero-control-dots">
              <button type="button" className={selling ? 'active' : ''} aria-label="Mostrar destaque de compra" aria-current={selling ? 'true' : undefined} aria-controls="hero-slide" onClick={() => setSlide(0)} />
              <button type="button" className={!selling ? 'active' : ''} aria-label="Mostrar destaque de manutenção" aria-current={!selling ? 'true' : undefined} aria-controls="hero-slide" onClick={() => setSlide(1)} />
            </div>
            {!reducedMotion && <button type="button" className="hero-control-pause" aria-label={paused ? 'Reproduzir apresentação automática' : 'Pausar apresentação automática'} onClick={() => setPaused(!paused)}>{paused ? <Play size={14} /> : <Pause size={14} />}</button>}
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-wrap">
            <img key={slide} src={`${import.meta.env.BASE_URL}images/${selling ? 'condensadoras.jpg' : 'manutencao.jpg'}`} alt={selling ? 'Unidades externas de aparelhos de ar-condicionado' : 'Profissional trabalhando na manutenção de um aparelho de ar-condicionado'} fetchPriority={selling ? 'high' : 'auto'} />
            <span className="image-tag"><span /> {selling ? 'COMPRA DE EQUIPAMENTOS' : 'SERVIÇO TÉCNICO'}</span>
          </div>
          <div className="hero-note">
            <span className="note-icon"><ArrowUpRight size={24} /></span>
            <div><strong>{selling ? <>Um novo destino<br />para seu aparelho.</> : <>Cuidado para o<br />seu aparelho.</>}</strong><small>FALE COM A NOSSA EQUIPE</small></div>
          </div>
        </div>
      </div>
      <div className="container trust-bar">
        <div className="trust-intro">MAIS TRANQUILIDADE<br /><strong>PARA VOCÊ.</strong></div>
        <div className="trust-item"><BadgeCheck /><span><strong>6 anos de experiência</strong><small>Conhecimento no ramo</small></span></div>
        <div className="trust-item"><MapPin /><span><strong>Região dos Lagos</strong><small>Atendimento local</small></span></div>
        <div className="trust-item"><Clock3 /><span><strong>Pagamento na hora</strong><small>Na compra do seu aparelho</small></span></div>
      </div>
    </section>
  )
}
