/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_STUDIO_NAME?: string;
  readonly VITE_STUDIO_OWNER?: string;
  readonly VITE_STUDIO_PHONE?: string;
  readonly VITE_STUDIO_WHATSAPP?: string;
  readonly VITE_STUDIO_ADDRESS?: string;
  readonly VITE_GOOGLE_SHEETS_WEBHOOK_URL?: string;
  readonly VITE_WEB3FORMS_ACCESS_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
