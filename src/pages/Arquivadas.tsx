import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Archive } from 'lucide-react';
import {
  NotificationDetailsDialog,
  type NotificationDetails,
} from '@/components/notifications/NotificationDetailsDialog';

const Arquivadas = () => {
  const notifications: NotificationDetails[] = [
    {
      id: 1,
      type: 'Tecnovigilância',
      sector: 'Ortopedia',
      date: '2025-09-28',
      status: 'archived',
      archivedDate: '2025-10-05',
      description: 'Queixa técnica relacionada a material utilizado durante procedimento ortopédico.',
      response: 'Análise concluída pela Tecnovigilância, com orientações registradas e fornecedor comunicado.',
    },
    {
      id: 2,
      type: 'Farmacovigilância',
      sector: 'Cardiologia',
      date: '2025-09-25',
      status: 'archived',
      archivedDate: '2025-10-03',
      description: 'Suspeita de reação adversa após administração de medicamento no setor de Cardiologia.',
      response: 'Caso avaliado e acompanhado pela equipe de Farmacovigilância até a estabilização do quadro relatado.',
    },
    {
      id: 3,
      type: 'Hemovigilância',
      sector: 'UTI',
      date: '2025-09-20',
      status: 'archived',
      archivedDate: '2025-09-30',
      description: 'Incidente identificado durante o processo transfusional e comunicado imediatamente à vigilância.',
      response: 'Investigação concluída, medidas preventivas definidas e devolutiva entregue à equipe da UTI.',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Notificações Arquivadas</h1>
        <p className="text-muted-foreground mt-1">
          {notifications.length} notificações arquivadas
        </p>
      </div>

      <div className="grid gap-4">
        {notifications.map((notification) => (
          <Card key={notification.id} className="opacity-80 hover:opacity-100 transition-opacity">
            <CardHeader className="pb-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 min-w-0">
                    <Archive className="h-4 w-4 text-muted-foreground" />
                    <CardTitle className="text-lg">{notification.type}</CardTitle>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Setor: {notification.sector}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Notificação: {notification.date} • Arquivada: {notification.archivedDate}
                  </p>
                </div>
                <Badge variant="outline" className="bg-muted">
                  Arquivada
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <NotificationDetailsDialog notification={notification} triggerSize="sm" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Arquivadas;
