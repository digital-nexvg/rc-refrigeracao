import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { ContactLink, WhatsAppIcon } from './Contact'

const links = [
  ['Início', '#inicio'],
  ['O que compramos', '#o-que-compramos'],
  ['Manutenção', '#manutencao'],
  ['Como funciona', '#como-funciona'],
  ['Contato', '#contato'],
]

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#inicio" className={`logo ${light ? 'logo-light' : ''}`} aria-label="RC Refrigeração - início">
      <span className="logo-mark">RC<span>.</span></span>
      <span className="logo-words">RC <strong>REFRIGERAÇÃO</strong><small>COMPRA E MANUTENÇÃO</small></span>
    </a>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />
        <nav className={`main-nav ${open ? 'is-open' : ''}`} id="main-nav" aria-label="Navegação principal">
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <ContactLink className="button button-dark mobile-nav-cta" location="menu_mobile" intent="geral" onClick={() => setOpen(false)}><WhatsAppIcon size={17} /> Falar pelo WhatsApp</ContactLink>
        </nav>
        <ContactLink className="button button-dark header-cta" location="cabecalho" intent="geral"><WhatsAppIcon size={17} /> Falar pelo WhatsApp</ContactLink>
        <button className="menu-toggle" type="button" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>
    </header>
  )
}
