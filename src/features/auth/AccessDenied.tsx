import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
export default function AccessDenied() { return <main className="min-h-screen flex flex-col items-center justify-center gap-4 p-6"><h1 className="text-2xl font-semibold">Acesso Negado</h1><p className="text-muted-foreground text-center">Seu perfil não tem permissão para acessar esta página.</p><Button asChild><Link to="/dashboard">Voltar ao painel</Link></Button></main>; }
