import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { authService } from '@/services/api/auth';
import { setAccessToken } from '@/services/api/client';
import type { AuthUser } from '@/services/api/types';
import { useInactivityLogout } from '@/hooks/useInactivityLogout';
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
interface AuthContextType {
  user: AuthUser | null; loading: boolean; isAuthenticated: boolean;
  login: (cpf: string, password: string) => Promise<void>; logout: () => Promise<void>;
  changePassword: (password: string, currentPassword?: string) => Promise<void>;
  hasPermission: (permission: string) => boolean;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => { let active = true; localStorage.removeItem('hospital_user'); authService.restore().then(data => { if (active) setUser(data?.user ?? null); }).finally(() => { if (active) setLoading(false); }); const expired = () => { setAccessToken(null); setUser(null); }; window.addEventListener('sinea:session-expired', expired); return () => { active = false; window.removeEventListener('sinea:session-expired', expired); }; }, []);
  const login = async (cpf: string, password: string) => { const data = await authService.login(cpf, password); setUser(data.user); };
  const logout = useCallback(async () => { setUser(null); await authService.logout().catch(() => undefined); }, []);
  const changePassword = async (password: string, currentPassword?: string) => { const data = await authService.changePassword(password, currentPassword); setUser(data.user); };
  useEffect(() => { if (!user) return; const check = () => { authService.me().then(setUser).catch(() => { setUser(null); setAccessToken(null); }); }; const timer = window.setInterval(check, 60000); window.addEventListener('focus', check); return () => { window.clearInterval(timer); window.removeEventListener('focus', check); }; }, [user?.id]);
  const idle = useInactivityLogout(Boolean(user), logout);
  return <AuthContext.Provider value={{ user, loading, login, logout, changePassword, isAuthenticated: Boolean(user), hasPermission: permission => Boolean(user && !user.mustChangePassword && user.permissions.includes(permission)) }}>
    {children}
    <Dialog open={idle.warning}><DialogContent onEscapeKeyDown={e => e.preventDefault()} onPointerDownOutside={e => e.preventDefault()} className="[&>button]:hidden"><DialogTitle>Sua sessão será encerrada</DialogTitle><DialogDescription>Sem atividade, você será desconectado em {idle.secondsLeft} segundos.</DialogDescription><DialogFooter><Button variant="outline" onClick={logout}>Sair</Button><Button onClick={idle.continueSession}>Continuar conectado</Button></DialogFooter></DialogContent></Dialog>
  </AuthContext.Provider>;
}
export function useAuth() { const context = useContext(AuthContext); if (!context) throw new Error('useAuth must be used within an AuthProvider'); return context; }
