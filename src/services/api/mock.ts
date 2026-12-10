// Exclusive to the explicitly labelled preview mode. Never used by the real API.
import { validateCpf, maskCpf, normalizeCpf } from '../../utils/cpf';
import { permissionsForRole, validPassword, temporaryPasswordExpired, MAX_LOGIN_ATTEMPTS, LOCK_MINUTES, TEMP_PASSWORD_HOURS } from '../../utils/access-rules';
import type { AuthUser, AuthResult, UserInput, CreatedUser } from './types';
type RecordUser = { user: AuthUser; cpf: string; password: string; attempts: number; version: number };
export const mockRoles = [{ id: 'manager', name: 'GERENCIADOR' }, { id: 'operator', name: 'USUARIO' }];
export const demoAccounts = [
  { name: 'Gerenciador de demonstração', cpf: '90000000191', password: 'Teste@2026', roleId: 'manager' },
  { name: 'Usuário de demonstração', cpf: '90000000272', password: 'Teste@2026', roleId: 'operator' },
];
// Compute fixture check digits, rather than relying on real personal identifiers.
const fixtureCpf = (base: string) => { let result = base; for (let n = 9; n <= 10; n++) { const sum = [...result].reduce((s, d, i) => s + Number(d) * (n + 1 - i), 0); result += String((sum * 10) % 11 % 10); } return result; };
demoAccounts.forEach((account, index) => { account.cpf = fixtureCpf(`90000000${index + 1}`); });
const records: RecordUser[] = demoAccounts.map((account, index) => ({ cpf: account.cpf, password: account.password, attempts: 0, version: 0, user: { id: `demo-${index}`, name: account.name, cpfMasked: maskCpf(account.cpf), roleId: account.roleId, roleName: mockRoles.find(r => r.id === account.roleId)?.name ?? 'USUARIO', permissions: permissionsForRole(account.roleId === 'manager' ? 'GERENCIADOR' : 'USUARIO'), mustChangePassword: true, active: true, lockedUntil: null, tempPasswordExpiresAt: new Date(Date.now() + TEMP_PASSWORD_HOURS * 3600000).toISOString() } }));
let session: { id: string; version: number } | null = null;
const result = (record: RecordUser): AuthResult => ({ user: { ...record.user }, accessToken: 'mock-only-not-a-real-token' });
const current = (permission?: string) => {
  const record = records.find(r => r.user.id === session?.id);
  if (!record || record.version !== session?.version || !record.user.active) { session = null; window.dispatchEvent(new Event('sinea:session-expired')); throw new Error('Sessão encerrada. Entre novamente.'); }
  if (permission && (record.user.mustChangePassword || !record.user.permissions.includes(permission))) throw new Error('Acesso negado');
  return record;
};
const temporary = () => { const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%'; const bytes = crypto.getRandomValues(new Uint32Array(12)); return Array.from(bytes, n => alphabet[n % alphabet.length]).join(''); };
export const mockAuth = {
  async login(cpf: string, password: string) {
    const record = records.find(r => r.cpf === normalizeCpf(cpf));
    if (!validateCpf(cpf) || !record || !record.user.active || (record.user.lockedUntil && Date.parse(record.user.lockedUntil) > Date.now())) throw new Error('CPF ou senha inválidos');
    if (record.password !== password) { record.attempts++; if (record.attempts >= MAX_LOGIN_ATTEMPTS) record.user.lockedUntil = new Date(Date.now() + LOCK_MINUTES * 60000).toISOString(); throw new Error('CPF ou senha inválidos'); }
    if (record.user.mustChangePassword && temporaryPasswordExpired(record.user.tempPasswordExpiresAt)) throw new Error('CPF ou senha inválidos');
    record.attempts = 0; record.user.lockedUntil = null; session = { id: record.user.id, version: record.version }; return result(record);
  },
  async me() { return { ...current().user }; },
  async restore() { return session ? result(current()) : null; },
  async logout() { session = null; },
  async changePassword(password: string, currentPassword?: string) { const record = current(); if (!validPassword(password) || password === record.password || (!record.user.mustChangePassword && currentPassword !== record.password)) throw new Error('A nova senha deve atender aos requisitos e ser diferente da senha atual.'); if (record.user.mustChangePassword && temporaryPasswordExpired(record.user.tempPasswordExpiresAt)) throw new Error('Senha temporária expirada. Solicite redefinição ao gerenciador.'); record.password = password; record.version++; record.user.mustChangePassword = false; record.user.tempPasswordExpiresAt = null; session = { id: record.user.id, version: record.version }; return result(record); },
};
const target = (id: string) => { const record = records.find(r => r.user.id === id); if (!record) throw new Error('Usuário não encontrado'); return record; };
export const mockUsers = {
  async list() { current('usuarios.ver'); return { users: records.map(r => ({ ...r.user })), roles: mockRoles }; },
  async create(input: UserInput): Promise<CreatedUser> { current('usuarios.criar'); const role = mockRoles.find(r => r.id === input.roleId); if (!role || !validateCpf(input.cpf) || !input.name.trim() || records.some(r => r.cpf === normalizeCpf(input.cpf))) throw new Error('Não foi possível criar o usuário. Verifique os dados.'); const password = temporary(); const record: RecordUser = { cpf: normalizeCpf(input.cpf), password, attempts: 0, version: 0, user: { id: crypto.randomUUID(), name: input.name.trim(), cpfMasked: maskCpf(input.cpf), roleId: role.id, roleName: role.name, permissions: permissionsForRole(role.name), active: true, mustChangePassword: true, lockedUntil: null, tempPasswordExpiresAt: new Date(Date.now() + 72 * 3600000).toISOString() } }; records.push(record); return { user: { ...record.user }, temporaryPassword: password }; },
  async edit(id: string, input: { name: string; roleId: string }) { const actor = current('usuarios.editar'); const record = target(id); const role = mockRoles.find(r => r.id === input.roleId); if (!role || !input.name.trim() || (actor === record && role.id !== record.user.roleId)) throw new Error('Não é possível alterar estes dados.'); if (role.id !== record.user.roleId) record.version++; Object.assign(record.user, { name: input.name.trim(), roleId: role.id, roleName: role.name, permissions: permissionsForRole(role.name) }); },
  async reset(id: string): Promise<CreatedUser> { const actor = current('usuarios.resetar_senha'); const record = target(id); if (actor === record) throw new Error('Solicite a outro gerenciador a redefinição da sua senha.'); record.password = temporary(); record.version++; record.attempts = 0; record.user.lockedUntil = null; record.user.mustChangePassword = true; record.user.tempPasswordExpiresAt = new Date(Date.now() + 72 * 3600000).toISOString(); return { user: { ...record.user }, temporaryPassword: record.password }; },
  async status(id: string, active: boolean) { const actor = current('usuarios.ativar_desativar'); const record = target(id); if (record === actor && !active) throw new Error('Não é possível desativar a própria conta.'); record.user.active = active; record.version++; },
  async unlock(id: string) { current('usuarios.desbloquear'); const record = target(id); record.attempts = 0; record.user.lockedUntil = null; },
  async revoke(id: string) { current('usuarios.revogar_sessoes'); target(id).version++; },
};
