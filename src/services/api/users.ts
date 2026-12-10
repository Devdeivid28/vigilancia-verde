import { api } from './client';
import { USE_MOCK } from './config';
import { mockUsers } from './mock';
import type { AuthUser, CreatedUser, RoleOption, UserInput } from './types';
export const usersService = {
  async list() { return USE_MOCK ? mockUsers.list() : (await api.get<{ users: AuthUser[]; roles: RoleOption[] }>('/users')).data; },
  async create(input: UserInput) { return USE_MOCK ? mockUsers.create(input) : (await api.post<CreatedUser>('/users', input)).data; },
  async edit(id: string, input: { name: string; roleId: string }) { if (USE_MOCK) return mockUsers.edit(id, input); await api.patch(`/users/${id}`, input); },
  async reset(id: string) { return USE_MOCK ? mockUsers.reset(id) : (await api.post<CreatedUser>(`/users/${id}/reset-password`)).data; },
  async status(id: string, active: boolean) { if (USE_MOCK) return mockUsers.status(id, active); await api.patch(`/users/${id}/status`, { active }); },
  async unlock(id: string) { if (USE_MOCK) return mockUsers.unlock(id); await api.post(`/users/${id}/unlock`); },
  async revoke(id: string) { if (USE_MOCK) return mockUsers.revoke(id); await api.post(`/users/${id}/revoke-sessions`); },
};
