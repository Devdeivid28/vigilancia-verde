import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, CheckCircle, Archive, FileText, ArrowUpRight, Plus, CalendarDays } from 'lucide-react';
import { DashboardCharts } from '@/components/dashboard/DashboardCharts';
import { demoSectors, demoTotal } from '@/lib/dashboard-demo';

const Dashboard = () => {
  const { user, hasPermission } = useAuth();
  const stats = [
    { title: 'Total de notificações', value: demoTotal, detail: 'Registros no período', icon: FileText, color: 'text-primary bg-primary/10', path: '/dashboard/pesquisa' },
    { title: 'Pendentes', value: 12, detail: 'Aguardando resposta', icon: Clock, color: 'text-status-pending bg-status-pending/10', path: '/dashboard/pendentes' },
    { title: 'Respondidas', value: 34, detail: 'Com resposta registrada', icon: CheckCircle, color: 'text-status-completed bg-status-completed/10', path: '/dashboard/respondidas' },
    { title: 'Arquivadas', value: 89, detail: 'Disponíveis no histórico', icon: Archive, color: 'text-status-archived bg-status-archived/10', path: '/dashboard/arquivadas' },
  ];
  const recentNotifications = [
    { id: '001', type: 'Tecnovigilância', sector: 'UTI', date: '07/10/2025', status: 'pending' },
    { id: '002', type: 'Farmacovigilância', sector: 'Pediatria', date: '06/10/2025', status: 'pending' },
    { id: '003', type: 'Hemovigilância', sector: 'Centro Cirúrgico', date: '06/10/2025', status: 'completed' },
    { id: '004', type: 'Tecnovigilância', sector: 'Emergência', date: '05/10/2025', status: 'pending' },
  ];
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-sm text-muted-foreground">{hasPermission('usuarios.ver') ? 'Visão administrativa' : 'Visão de vigilância'}</p>
          <h1 className="page-heading">Painel de notificações</h1>
          <p className="mt-2 text-sm text-muted-foreground">Bem-vindo, {user?.name}.</p>
        </div>
        <Button asChild><Link to="/"><Plus className="h-4 w-4" />Nova notificação</Link></Button>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-border py-3">
        <span className="inline-flex items-center gap-2 text-sm text-muted-foreground"><CalendarDays className="h-4 w-4" />Jul – Dez 2026</span>
        <Badge variant="outline" className="bg-status-pending/5 text-status-pending border-status-pending/20 font-normal">Dados demonstrativos</Badge>
      </div>
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {stats.map(({ icon: Icon, ...stat }) => (
          <Link key={stat.title} to={stat.path} className="group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <Card className="h-full transition-colors group-hover:border-primary/40">
              <CardContent className="p-4 sm:p-5">
                <div className="mb-4 flex items-center justify-between"><div className={`flex h-9 w-9 items-center justify-center rounded-md ${stat.color}`}><Icon className="h-4 w-4" /></div><ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" /></div>
                <p className="text-xs sm:text-sm text-muted-foreground">{stat.title}</p>
                <p className="mt-1 text-3xl font-semibold tabular-nums">{stat.value}</p>
                <p className="mt-2 text-xs text-muted-foreground">{stat.detail}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
      <div className="space-y-8 border-b border-border pb-8"><DashboardCharts /></div>
      <section className="grid gap-6 sm:grid-cols-2">
        <div className="flex items-center gap-4"><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-status-completed/10 text-status-completed"><CheckCircle className="h-6 w-6" /></div><div><p className="text-sm text-muted-foreground">Respondidas ou arquivadas</p><p className="mt-1 text-2xl font-semibold">{Math.round(123 / demoTotal * 100)}% <span className="text-sm font-normal text-muted-foreground">· 123 de {demoTotal}</span></p></div></div>
        <div className="flex items-center gap-4"><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-chart-2/10 text-chart-2"><FileText className="h-6 w-6" /></div><div><p className="text-sm text-muted-foreground">Setor com mais notificações</p><p className="mt-1 text-2xl font-semibold">{demoSectors[0]?.name} <span className="text-sm font-normal text-muted-foreground">· {demoSectors[0]?.total} registros</span></p></div></div>
      </section>
      <section className="border-t border-border pt-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2"><div><h2 className="text-lg font-semibold">Notificações recentes</h2><p className="mt-1 text-sm text-muted-foreground">Registros de exemplo do histórico</p></div><Button asChild variant="ghost" size="sm"><Link to="/dashboard/pesquisa">Ver histórico<ArrowUpRight className="h-4 w-4" /></Link></Button></div>
        <div className="divide-y divide-border">
          {recentNotifications.map(item => <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-4"><div className="flex min-w-0 items-center gap-3"><span className="hidden w-10 text-xs tabular-nums text-muted-foreground sm:block">#{item.id}</span><div><p className="text-sm font-medium">{item.type}</p><p className="mt-1 text-xs text-muted-foreground">{item.sector} · {item.date}</p></div></div><Badge variant="outline" className={item.status === 'pending' ? 'bg-status-pending/10 text-status-pending border-status-pending/20' : 'bg-status-completed/10 text-status-completed border-status-completed/20'}>{item.status === 'pending' ? 'Pendente' : 'Respondida'}</Badge></div>)}
        </div>
      </section>
    </div>
  );
};
export default Dashboard;
