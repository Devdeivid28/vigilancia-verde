export interface AuthUser {
  id: string; name: string; cpfMasked: string; roleId: string; roleName: string; permissions: string[];
  mustChangePassword: boolean; active: boolean; lockedUntil: string | null; tempPasswordExpiresAt: string | null;
}
export interface AuthResult { user: AuthUser; accessToken: string }
export interface UserInput { name: string; cpf: string; roleId: string }
export interface CreatedUser { user: AuthUser; temporaryPassword: string }
export interface RoleOption { id: string; name: string }
