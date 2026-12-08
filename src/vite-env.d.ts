/// <reference types="vite/client" />

// the variables we use from the .env file
interface ImportMetaEnv {
  readonly VITE_API_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
