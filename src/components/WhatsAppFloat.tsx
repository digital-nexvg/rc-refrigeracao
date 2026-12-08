import { ContactLink, WhatsAppIcon } from './Contact'

export function WhatsAppFloat() {
  return <ContactLink className="whatsapp-float" location="flutuante" intent="geral" ariaLabel="Falar com a RC Refrigeração pelo WhatsApp"><WhatsAppIcon size={27} /></ContactLink>
}
