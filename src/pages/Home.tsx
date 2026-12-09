import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FileText, Pill, Droplet, LogIn, SprayCan, TrendingDown, BadgeCheck, Bandage, Stethoscope, ArrowUpRight } from 'lucide-react';
import logoSinea from '@/assets/sinea-logo-tipo-gradiente.png';

const sectors = [
  { title: 'Tecnovigilância', description: 'Notificações de artigos e equipamentos médicos', icon: FileText, path: '/tecnovigilancia/form', color: 'bg-primary' },
  { title: 'Farmacovigilância', description: 'Notificações de eventos adversos relacionados a medicamentos', icon: Pill, path: '/farmacovigilancia/form', color: 'bg-status-completed' },
  { title: 'Hemovigilância', description: 'Notificações de incidentes transfusionais', icon: Droplet, path: '/hemovigilancia/form', color: 'bg-chart-2' },
  { title: 'Saneantes', description: 'Notificações de ocorrências com produtos saneantes', icon: SprayCan, path: '/saneantes/form', color: 'bg-status-archived' },
  { title: 'Quedas', description: 'Notificações de quedas de pacientes', icon: TrendingDown, path: '/quedas/form', color: 'bg-destructive' },
  { title: 'Identificação', description: 'Notificações de falha de identificação do paciente', icon: BadgeCheck, path: '/identificacao/form', color: 'bg-chart-3' },
  { title: 'Lesão de Pele', description: 'Notificações de lesões de pele e eventos adversos', icon: Bandage, path: '/lesao-pele/form', color: 'bg-chart-4' },
  { title: 'Cirurgia Segura', description: 'Notificações de eventos adversos cirúrgicos', icon: Stethoscope, path: '/cirurgia-segura/form', color: 'bg-sidebar' },
];

const Home = () => (
  <div className="min-h-screen bg-background">
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <img src={logoSinea} alt="SINEA" className="h-10 w-auto max-w-[165px] object-contain" width={860} height={208} />
        <Button asChild variant="outline" size="sm"><Link to="/login"><LogIn className="h-4 w-4" />Acesso interno</Link></Button>
      </div>
    </header>
    <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
      <div className="mb-8"><p className="mb-2 text-sm font-medium text-primary">Segurança do paciente</p><h1 className="text-2xl font-semibold leading-tight sm:text-3xl">Sistema de Notificação de Eventos Adversos</h1></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {sectors.map(({ icon: Icon, ...sector }) => (
          <Link key={sector.path} to={sector.path} className="group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <Card className="h-full transition-colors group-hover:border-primary/50">
              <CardContent className="flex h-full flex-col p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-lg transition-transform group-hover:scale-105 ${sector.color}`}>
                    <Icon className="h-5 w-5 text-icon-foreground" />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                </div>
                <h2 className="break-words text-lg font-semibold leading-snug">{sector.title}</h2>
                <p className="mt-2 mb-6 text-sm leading-relaxed text-muted-foreground">{sector.description}</p>
                <span className="mt-auto inline-flex h-10 w-full items-center justify-center rounded-md border border-input bg-background text-sm font-medium transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">Fazer notificação</span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
      <footer className="mt-8 border-t border-border pt-5 text-xs text-muted-foreground">SINEA · Sistema de Notificação de Eventos Adversos</footer>
    </main>
  </div>
);
export default Home;
