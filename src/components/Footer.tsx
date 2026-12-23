import { ArrowUpRight } from 'lucide-react'
import { ContactLink } from './Contact'
import { Logo } from './Header'
import { phoneDisplay, validPhone } from './contact-config'
import nexvgLogo from '../../images/logonex.jpg'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about"><Logo light /><p>Compra de aparelhos de ar-condicionado usados, parados e com defeito e serviço técnico de manutenção.</p></div>
          <div><h2>NAVEGAÇÃO</h2><a href="#inicio">Início</a><a href="#o-que-compramos">O que compramos</a><a href="#manutencao">Manutenção</a><a href="#como-funciona">Como funciona</a><a href="#contato">Contato</a></div>
          <div><h2>ONDE ESTAMOS</h2><p>Rua Cabo Frio, nº 145, Aquarius,<br />Cabo Frio – RJ.</p><p>Atendimento na Região dos Lagos – RJ.</p></div>
          <div><h2>FALE CONOSCO</h2><ContactLink className="footer-contact" location="rodape" intent="geral">WhatsApp {validPhone && phoneDisplay} <ArrowUpRight size={16} /></ContactLink><p>CNPJ: 29.078.864/0001-08</p></div>
        </div>
        <div className="footer-bottom"><span>© {year} RC Refrigeração. Todos os direitos reservados.</span><span>FEITO PARA BONS NEGÓCIOS <b>✳</b></span><div className="footer-credit">Desenvolvido por <a href="https://nexvg.com.br" target="_blank" rel="noopener noreferrer"><img src={nexvgLogo} alt="" /> nexvg.com.br</a></div></div>
      </div>
    </footer>
  )
}
