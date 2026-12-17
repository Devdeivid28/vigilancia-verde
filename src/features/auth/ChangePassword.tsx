import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { passwordRequirements, validPassword } from '@/utils/access-rules';
import { apiError } from '@/services/api/client';
import logo from '@/assets/sinea-logo-tipo-gradiente.png';
export default function ChangePassword() {
  const { user, changePassword, logout } = useAuth();
  const [password, setPassword] = useState(''); const [confirmation, setConfirmation] = useState(''); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  if (user && !user.mustChangePassword) return <Navigate to="/dashboard" replace />;
  const requirements = passwordRequirements(password);
  const labels = { length: 'Pelo menos 8 caracteres', uppercase: 'Uma letra maiúscula', lowercase: 'Uma letra minúscula', number: 'Um número', special: 'Um caractere especial' };
  async function submit(e: React.FormEvent) { e.preventDefault(); setError(''); if (!validPassword(password) || password !== confirmation) { setError('Confira os requisitos e a confirmação da senha.'); return; } setBusy(true); try { await changePassword(password); } catch (err) { setError(apiError(err)); } finally { setBusy(false); } }
  return <div className="min-h-screen bg-background flex items-center justify-center p-4"><div className="w-full max-w-md space-y-5"><img src={logo} alt="SINEA" className="h-11 w-auto mx-auto" /><Card><CardHeader><CardTitle>Troca de senha obrigatória</CardTitle><CardDescription>Antes de acessar o sistema, substitua sua senha temporária por uma senha pessoal e diferente.</CardDescription></CardHeader><CardContent><form onSubmit={submit} className="space-y-4">{error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}<div className="space-y-2"><Label htmlFor="new-password">Nova senha</Label><Input id="new-password" type="password" autoComplete="new-password" maxLength={128} value={password} onChange={e => setPassword(e.target.value)} required /></div><ul className="text-sm space-y-1">{Object.entries(labels).map(([key, label]) => <li key={key} className={requirements[key as keyof typeof requirements] ? 'text-primary' : 'text-muted-foreground'}>{requirements[key as keyof typeof requirements] ? '✓' : '○'} {label}</li>)}</ul><div className="space-y-2"><Label htmlFor="confirm-password">Confirmar nova senha</Label><Input id="confirm-password" type="password" autoComplete="new-password" maxLength={128} value={confirmation} onChange={e => setConfirmation(e.target.value)} required /></div><Button className="w-full" disabled={busy} type="submit">{busy ? 'Salvando…' : 'Salvar nova senha'}</Button><Button className="w-full" variant="ghost" type="button" onClick={logout}>Sair</Button></form></CardContent></Card></div></div>;
}
