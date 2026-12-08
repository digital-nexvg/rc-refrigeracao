import { useContext } from 'react'
import type { ReactNode } from 'react'
import { ContactContext } from './contact-context'

const messages = {
  venda: 'Olá! Tenho um aparelho de ar-condicionado que gostaria de vender. Gostaria de saber como funciona a avaliação.',
  manutencao: 'Olá! Gostaria de saber mais sobre o serviço de manutenção de ar-condicionado.',
  geral: 'Olá! Gostaria de saber mais sobre os serviços da RC Refrigeração.',
}
const phone = import.meta.env.VITE_WHATSAPP_NUMBER?.trim() ?? ''
const validPhone = /^[1-9]\d{10,14}$/.test(phone)

type ContactLinkProps = {
  children: ReactNode
  className: string
  location: string
  intent?: keyof typeof messages
  ariaLabel?: string
  onClick?: () => void
}

export function ContactLink({ children, className, location, intent = 'venda', ariaLabel, onClick }: ContactLinkProps) {
  const showNotice = useContext(ContactContext)

  if (!validPhone) {
    return <button type="button" className={className} aria-label={ariaLabel} onClick={() => { onClick?.(); showNotice() }}>{children}</button>
  }

  return (
    <a
      className={className}
      href={`https://wa.me/${phone}?text=${encodeURIComponent(messages[intent])}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={() => {
        window.dataLayer = window.dataLayer || []
        window.dataLayer.push({ event: 'whatsapp_click', contact_location: location, contact_intent: intent })
        onClick?.()
      }}
    >
      {children}
    </a>
  )
}

export function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.88 11.88 0 0 0 12.05 0C5.45 0 .08 5.37.08 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.19-1.62a11.94 11.94 0 0 0 5.86 1.5h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.2-3.51-8.43ZM12.06 21.86h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.67.96.98-3.58-.24-.37a9.9 9.9 0 0 1-1.52-5.31c0-5.44 4.42-9.86 9.87-9.86a9.8 9.8 0 0 1 6.98 2.9 9.8 9.8 0 0 1 2.88 6.97c0 5.45-4.42 9.88-9.86 9.88Zm5.41-7.4c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.47-1.76-1.64-2.06-.18-.3-.02-.46.13-.61.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.61-.92-2.2-.24-.57-.48-.49-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.1 4.5.71.31 1.27.49 1.7.63.72.23 1.38.19 1.9.12.58-.09 1.77-.73 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z" />
    </svg>
  )
}
