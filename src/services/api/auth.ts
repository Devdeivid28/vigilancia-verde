import { api, refreshAccess, setAccessToken } from './client';
import { USE_MOCK } from './config';
import { mockAuth } from './mock';
import type { AuthResult, AuthUser } from './types';
export const authService = {
  async login(cpf: string, senha: string) { const data = USE_MOCK ? await mockAuth.login(cpf, senha) : (await api.post<AuthResult>('/auth/login', { cpf, senha })).data; setAccessToken(data.accessToken); return data; },
  async me() { return USE_MOCK ? mockAuth.me() : (await api.get<AuthUser>('/auth/me')).data; },
  async restore() { if (USE_MOCK) return mockAuth.restore(); try { const data = await refreshAccess(); const user = await this.me(); return { ...data, user }; } catch { setAccessToken(null); return null; } },
  async logout() { try { if (USE_MOCK) await mockAuth.logout(); else await api.post('/auth/logout'); } finally { setAccessToken(null); } },
  async changePassword(senha: string, currentPassword?: string) { const data = USE_MOCK ? await mockAuth.changePassword(senha, currentPassword) : (await api.post<AuthResult>('/auth/change-password', { senha, currentPassword })).data; setAccessToken(data.accessToken); return data; },
};
