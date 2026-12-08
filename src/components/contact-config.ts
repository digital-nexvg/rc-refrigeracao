export const phone = import.meta.env.VITE_WHATSAPP_NUMBER?.trim() ?? ''
export const validPhone = /^[1-9]\d{10,14}$/.test(phone)
export const phoneDisplay = /^55\d{11}$/.test(phone)
  ? phone.replace(/^55(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3')
  : `+${phone}`
