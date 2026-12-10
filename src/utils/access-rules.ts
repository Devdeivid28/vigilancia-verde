export const operationalPermissions = ['painel.ver', 'notificacoes.ver', 'pesquisa.ver', 'configuracoes.ver'];
export const managementPermissions = ['usuarios.ver', 'usuarios.criar', 'usuarios.editar', 'usuarios.resetar_senha', 'usuarios.desbloquear', 'usuarios.ativar_desativar', 'usuarios.revogar_sessoes'];
export const permissionsForRole = (role: string) => role === 'GERENCIADOR' ? [...operationalPermissions, ...managementPermissions] : [...operationalPermissions];
export const passwordRequirements = (value: string) => ({ length: value.length >= 8, uppercase: /[A-Z]/.test(value), lowercase: /[a-z]/.test(value), number: /\d/.test(value), special: /[^A-Za-z0-9\s]/.test(value) });
export const validPassword = (value: string) => Object.values(passwordRequirements(value)).every(Boolean) && value.length <= 128;
export const TEMP_PASSWORD_HOURS = 72;
export const MAX_LOGIN_ATTEMPTS = 5;
export const LOCK_MINUTES = 15;
export const INACTIVITY_MINUTES = 30;
export const WARNING_MINUTES = 1;
export const temporaryPasswordExpired = (expiresAt: string | null, now = Date.now()) => !expiresAt || Date.parse(expiresAt) <= now;
export function inactivityState(lastActivity: number, now: number, minutes = INACTIVITY_MINUTES, warning = WARNING_MINUTES) {
  const remaining = lastActivity + minutes * 60_000 - now;
  return remaining <= 0 ? 'expired' : remaining <= warning * 60_000 ? 'warning' : 'active';
}
