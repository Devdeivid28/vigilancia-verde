import { Eye } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button, type ButtonProps } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

export type NotificationStatus = 'pending' | 'completed' | 'archived';
export type NotificationPriority = 'high' | 'medium' | 'low';

export interface NotificationDetails {
  id: number;
  type: string;
  sector: string;
  date: string;
  status: NotificationStatus;
  priority?: NotificationPriority;
  respondedDate?: string;
  archivedDate?: string;
  description?: string;
  response?: string;
}

interface NotificationDetailsDialogProps {
  notification: NotificationDetails;
  triggerLabel?: string;
  triggerSize?: ButtonProps['size'];
}

const statusLabels: Record<NotificationStatus, string> = {
  pending: 'Pendente',
  completed: 'Respondida',
  archived: 'Arquivada',
};

const statusStyles: Record<NotificationStatus, string> = {
  pending: 'border-0 bg-status-pending text-primary-foreground',
  completed: 'border-0 bg-status-completed text-primary-foreground',
  archived: 'bg-muted text-foreground',
};

const priorityLabels: Record<NotificationPriority, string> = {
  high: 'Alta',
  medium: 'Média',
  low: 'Baixa',
};

const formatDate = (date: string) => {
  const [year, month, day] = date.split('-');
  return `${day}/${month}/${year}`;
};

const DetailItem = ({ label, value }: { label: string; value: string }) => (
  <div className="rounded-md border border-border bg-muted/30 p-3">
    <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</dt>
    <dd className="mt-1 text-sm font-medium text-foreground">{value}</dd>
  </div>
);

export const NotificationDetailsDialog = ({
  notification,
  triggerLabel = 'Ver Detalhes',
  triggerSize = 'default',
}: NotificationDetailsDialogProps) => {
  const protocol = `SINEA-${notification.date.slice(0, 4)}-${String(notification.id).padStart(4, '0')}`;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size={triggerSize}
          className="gap-2"
          aria-label={`${triggerLabel}: ${notification.type}`}
        >
          <Eye className="h-4 w-4" />
          {triggerLabel}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader className="gap-3 pr-8">
          <div className="flex flex-wrap items-center gap-3">
            <DialogTitle>{notification.type}</DialogTitle>
            <Badge variant="outline" className={statusStyles[notification.status]}>
              {statusLabels[notification.status]}
            </Badge>
          </div>
          <DialogDescription>
            Informações da notificação demonstrativa • Protocolo {protocol}
          </DialogDescription>
        </DialogHeader>

        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <DetailItem label="Protocolo" value={protocol} />
          <DetailItem label="Setor" value={notification.sector} />
          <DetailItem label="Data da notificação" value={formatDate(notification.date)} />
          {notification.priority && (
            <DetailItem label="Prioridade" value={priorityLabels[notification.priority]} />
          )}
          {notification.respondedDate && (
            <DetailItem label="Data da resposta" value={formatDate(notification.respondedDate)} />
          )}
          {notification.archivedDate && (
            <DetailItem label="Data do arquivamento" value={formatDate(notification.archivedDate)} />
          )}
        </dl>

        <section className="space-y-2" aria-labelledby="notification-description">
          <h3 id="notification-description" className="text-sm font-semibold text-foreground">
            Descrição do evento
          </h3>
          <p className="rounded-md border border-border bg-card p-4 text-sm leading-relaxed text-muted-foreground">
            {notification.description ?? 'Nenhuma descrição complementar registrada.'}
          </p>
        </section>

        {notification.response && (
          <section className="space-y-2" aria-labelledby="notification-response">
            <h3 id="notification-response" className="text-sm font-semibold text-foreground">
              Encaminhamento e resposta
            </h3>
            <p className="rounded-md border border-border bg-status-completed/10 p-4 text-sm leading-relaxed text-foreground">
              {notification.response}
            </p>
          </section>
        )}

        <DialogFooter className="pt-2">
          <DialogClose asChild>
            <Button variant="outline">Fechar</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
