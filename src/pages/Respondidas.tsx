import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Archive } from 'lucide-react';
import { toast } from 'sonner';
import {
  NotificationDetailsDialog,
  type NotificationDetails,
} from '@/components/notifications/NotificationDetailsDialog';

const Respondidas = () => {
  const notifications: NotificationDetails[] = [
    {
      id: 1,
      type: 'Hemovigilância',
      sector: 'Centro Cirúrgico',
      date: '2025-10-06',
      status: 'completed',
      respondedDate: '2025-10-07',
      description: 'Sinais de reação identificados durante a administração de hemocomponente.',
      response: 'A equipe de Hemovigilância analisou o caso e orientou a unidade sobre o acompanhamento e os registros necessários.',
    },
    {
      id: 2,
      type: 'Tecnovigilância',
      sector: 'UTI',
      date: '2025-10-05',
      status: 'completed',
      respondedDate: '2025-10-06',
      description: 'Apresentação de falha recorrente em equipamento utilizado no monitoramento do paciente.',
      response: 'O equipamento foi retirado de uso e encaminhado para avaliação da manutenção especializada.',
    },
    {
      id: 3,
      type: 'Farmacovigilância',
      sector: 'Clínica Médica',
      date: '2025-10-04',
      status: 'completed',
      respondedDate: '2025-10-05',
      description: 'Evento adverso relatado após administração de medicamento prescrito pela equipe médica.',
      response: 'A Farmacovigilância registrou a análise farmacoterapêutica e comunicou o desfecho ao setor notificante.',
    },
  ];

  const archiveNotification = (id: number) => {
    toast.success('Notificação arquivada');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Notificações Respondidas</h1>
        <p className="text-muted-foreground mt-1">
          {notifications.length} notificações já foram respondidas
        </p>
      </div>

      <div className="grid gap-4">
        {notifications.map((notification) => (
          <Card key={notification.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 min-w-0">
                    <CheckCircle className="h-4 w-4 text-status-completed" />
                    <CardTitle className="text-lg">{notification.type}</CardTitle>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Setor: {notification.sector}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Notificação: {notification.date} • Resposta: {notification.respondedDate}
                  </p>
                </div>
                <Badge className="bg-status-completed hover:bg-status-completed/90">
                  Respondida
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                <NotificationDetailsDialog notification={notification} />
                <Button
                  variant="outline"
                  onClick={() => archiveNotification(notification.id)}
                  className="gap-2"
                >
                  <Archive className="h-4 w-4" />
                  Arquivar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Respondidas;
