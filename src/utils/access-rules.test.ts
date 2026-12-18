import { describe, it, expect } from 'vitest';
import { normalizeCpf, formatCpf, validateCpf, maskCpf } from './cpf';
import { permissionsForRole, passwordRequirements, validPassword, temporaryPasswordExpired, inactivityState, TEMP_PASSWORD_HOURS, MAX_LOGIN_ATTEMPTS, LOCK_MINUTES } from './access-rules';
describe('regras institucionais', () => {
  it('valida os dígitos do CPF e rejeita números repetidos', () => { expect(validateCpf('529.982.247-25')).toBe(true); expect(validateCpf('52998224724')).toBe(false); expect(validateCpf('11111111111')).toBe(false); });
  it('normaliza e mascara CPF fora do campo de entrada', () => { expect(normalizeCpf('529.982.247-25')).toBe('52998224725'); expect(formatCpf('52998224725')).toBe('529.982.247-25'); expect(maskCpf('52998224725')).toBe('***.982.247-**'); });
  it('usuário operacional não gerencia usuários', () => { expect(permissionsForRole('USUARIO')).not.toContain('usuarios.ver'); expect(permissionsForRole('GERENCIADOR')).toContain('usuarios.resetar_senha'); });
  it('senha tem no mínimo oito caracteres e todas as classes exigidas', () => { expect(validPassword('Abcdef1!')).toBe(true); for (const value of ['Abcde1!', 'abcdef1!', 'ABCDEF1!', 'Abcdefg!', 'Abcdef12']) expect(validPassword(value)).toBe(false); expect(passwordRequirements('Abcdef1!').length).toBe(true); });
  it('senha temporária expira em 72 horas', () => { expect(TEMP_PASSWORD_HOURS).toBe(72); const now = Date.parse('2026-12-10T00:00:00Z'); expect(temporaryPasswordExpired('2026-12-13T00:00:00Z', now + 72 * 3600000)).toBe(true); expect(temporaryPasswordExpired('2026-12-13T00:00:00Z', now + 71 * 3600000)).toBe(false); });
  it('bloqueio institucional é de cinco falhas por quinze minutos', () => { expect(MAX_LOGIN_ATTEMPTS).toBe(5); expect(LOCK_MINUTES).toBe(15); });
  it('avisa um minuto antes e encerra após trinta minutos', () => { expect(inactivityState(0, 28 * 60000)).toBe('active'); expect(inactivityState(0, 29 * 60000)).toBe('warning'); expect(inactivityState(0, 30 * 60000)).toBe('expired'); expect(inactivityState(30 * 60000, 30 * 60000)).toBe('active'); });
});
