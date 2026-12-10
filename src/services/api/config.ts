export const USE_MOCK = (import.meta.env.VITE_USE_MOCK ?? 'true') === 'true';
export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3333';
const positive = (value: unknown, fallback: number) => { const number = Number(value); return Number.isFinite(number) && number > 0 ? number : fallback; };
export const inactivityMinutes = positive(import.meta.env.VITE_INACTIVITY_MINUTES, 30);
export const warningMinutes = Math.min(positive(import.meta.env.VITE_INACTIVITY_WARNING_MINUTES, 1), inactivityMinutes / 2);
