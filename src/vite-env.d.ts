/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WHATSAPP_NUMBER?: string
  readonly VITE_GTM_ID?: string
  readonly VITE_SITE_URL?: string
}

interface Window {
  dataLayer: Record<string, unknown>[]
}
