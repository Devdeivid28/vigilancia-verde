import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ArrowLeft, Lock, User } from 'lucide-react';
import { toast } from 'sonner';
import { formatCpf, normalizeCpf, validateCpf, maskCpf } from '@/utils/cpf';
import { USE_MOCK } from '@/services/api/config';
import { demoAccounts } from '@/services/api/mock';
import logoSinea from '@/assets/sinea-logo-tipo-gradiente.png';

const Login = () => {
  const [cpf, setCpf] = useState('');
  const [busy, setBusy] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) navigate(user?.mustChangePassword ? '/trocar-senha' : '/dashboard', { replace: true });
  }, [isAuthenticated, user?.mustChangePassword, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setError('');
    if (!validateCpf(cpf)) { setError('CPF ou senha inválidos'); return; }
    setBusy(true);
    try { await login(normalizeCpf(cpf), password); toast.success('Login realizado com sucesso!'); }
    catch { setError('CPF ou senha inválidos'); }
    finally { setBusy(false); }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-5">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="h-4 w-4" />
            Voltar para página inicial
          </Link>
          <img src={logoSinea} alt="SINEA" className="h-11 w-auto max-w-[190px] object-contain mx-auto" width={860} height={208} />
          <p className="text-muted-foreground mt-2">Área de acesso restrito</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Login</CardTitle>
            <CardDescription>
              Entre com suas credenciais para acessar o sistema
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="cpf">CPF</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="cpf"
                    autoComplete="username"
                    type="text"
                    value={cpf}
                    onChange={(e) => setCpf(formatCpf(e.target.value))}
                    className="pl-9"
                    placeholder="000.000.000-00"
                    inputMode="numeric"
                    maxLength={14}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    maxLength={128}
                    autoComplete="current-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-9"
                    placeholder="Digite sua senha"
                    required
                  />
                </div>
              </div>

              <Button disabled={busy} type="submit" className="w-full" size="lg">
                {busy ? 'Entrando…' : 'Entrar'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {USE_MOCK && <Card className="bg-transparent border-0 shadow-none">
          <CardHeader><CardTitle className="text-sm">Modo demonstração — sem servidor</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <p className="text-xs text-muted-foreground">Dados fictícios, apagados ao recarregar. Escolha um acesso; a primeira entrada exige trocar a senha.</p>
            {demoAccounts.map(account => <Button key={account.roleId} variant="outline" className="w-full h-auto py-3 flex flex-col" onClick={() => { setCpf(formatCpf(account.cpf)); setPassword(account.password); setError(''); }}><span>{account.name}</span><span className="text-xs font-normal text-muted-foreground">{maskCpf(account.cpf)}</span></Button>)}
          </CardContent>
        </Card>}

      </div>
    </div>
  );
};

export default Login;
