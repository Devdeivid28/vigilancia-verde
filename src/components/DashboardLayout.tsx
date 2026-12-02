import { Link, useLocation } from 'react-router-dom';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/AppSidebar';
import { useAuth } from '@/contexts/AuthContext';
import { ChevronRight, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

const pageTitles: Record<string, string> = {
  '/dashboard': 'Painel', '/dashboard/pendentes': 'Pendentes', '/dashboard/respondidas': 'Respondidas',
  '/dashboard/arquivadas': 'Arquivadas', '/dashboard/pesquisa': 'Pesquisa', '/dashboard/configuracoes': 'Configurações', '/dashboard/usuarios': 'Gestão de Usuários',
};
export const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  const { user } = useAuth();
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <AppSidebar />
        <main className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-4 sm:px-7">
            <div className="flex min-w-0 items-center gap-3"><SidebarTrigger aria-label="Abrir ou recolher menu" title="Abrir ou recolher menu" /><span className="hidden text-sm text-muted-foreground sm:block">SINEA</span><ChevronRight className="hidden h-3 w-3 text-muted-foreground sm:block" /><span className="truncate text-sm font-medium">{pageTitles[pathname] ?? 'Painel'}</span></div>
            <div className="flex shrink-0 items-center gap-3"><Button variant="ghost" size="icon" asChild><Link to="/dashboard/pesquisa" aria-label="Pesquisar notificações" title="Pesquisar notificações"><Search className="h-4 w-4" /></Link></Button><div className="hidden border-l border-border pl-4 text-right md:block"><p className="text-xs font-medium">{user?.role === 'admin' ? 'Administrador' : 'Equipe de vigilância'}</p><p className="text-xs text-muted-foreground">{user?.username}</p></div><span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary" aria-hidden="true">{user?.name.slice(0, 1)}</span></div>
          </header>
          <div className="dashboard-content mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-7 sm:py-8 lg:px-9">{children}</div>
        </main>
      </div>
    </SidebarProvider>
  );
};
