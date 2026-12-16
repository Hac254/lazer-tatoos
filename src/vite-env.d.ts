/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_STUDIO_NAME?: string;
  readonly VITE_STUDIO_OWNER?: string;
  readonly VITE_STUDIO_PHONE?: string;
  readonly VITE_STUDIO_WHATSAPP?: string;
  readonly VITE_STUDIO_ADDRESS?: string;
  readonly VITE_GOOGLE_SHEETS_WEBHOOK_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
