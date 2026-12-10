/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
  readonly VITE_USE_MOCK?: string;
  readonly VITE_INACTIVITY_MINUTES?: string;
  readonly VITE_INACTIVITY_WARNING_MINUTES?: string;
}
