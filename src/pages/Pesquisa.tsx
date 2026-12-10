import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter } from 'lucide-react';
import {
  NotificationDetailsDialog,
  type NotificationDetails,
} from '@/components/notifications/NotificationDetailsDialog';

const Pesquisa = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const mockResults: NotificationDetails[] = [
    {
      id: 1,
      type: 'Tecnovigilância',
      sector: 'UTI',
      date: '2025-10-07',
      status: 'pending',
      priority: 'high',
      description: 'Falha identificada no funcionamento de equipamento médico durante a assistência no setor.',
    },
    {
      id: 2,
      type: 'Farmacovigilância',
      sector: 'Pediatria',
      date: '2025-10-06',
      status: 'completed',
      respondedDate: '2025-10-07',
      description: 'Relato de evento adverso após a administração de medicamento, com acompanhamento da equipe assistencial.',
      response: 'A Farmacovigilância concluiu a análise do caso e encaminhou as orientações ao setor notificante.',
    },
    {
      id: 3,
      type: 'Hemovigilância',
      sector: 'Centro Cirúrgico',
      date: '2025-10-05',
      status: 'archived',
      archivedDate: '2025-10-08',
      description: 'Reação observada durante a administração de hemocomponente, com avaliação imediata da equipe.',
      response: 'Investigação concluída pela Hemovigilância e notificação arquivada após a devolutiva ao setor.',
    },
  ];

  const statusLabels = {
    pending: 'Pendente',
    completed: 'Respondida',
    archived: 'Arquivada',
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Pesquisar Notificações</h1>
        <p className="text-muted-foreground mt-1">
          Busque notificações anteriores por tipo, setor ou data
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 min-w-0">
            <Filter className="h-5 w-5" />
            Filtros de Pesquisa
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="search">Buscar</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Setor, paciente, produto..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Tipo de Notificação</Label>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger id="type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="tecnovigilancia">Tecnovigilância</SelectItem>
                  <SelectItem value="farmacovigilancia">Farmacovigilância</SelectItem>
                  <SelectItem value="hemovigilancia">Hemovigilância</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger id="status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="pending">Pendentes</SelectItem>
                  <SelectItem value="completed">Respondidas</SelectItem>
                  <SelectItem value="archived">Arquivadas</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button className="gap-2">
            <Search className="h-4 w-4" />
            Buscar
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <h2 className="text-lg font-semibold">Resultados da Pesquisa</h2>
        {mockResults.map((result) => (
          <Card key={result.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-medium">{result.type}</h3>
                  <p className="text-sm text-muted-foreground">
                    Setor: {result.sector} • {result.date}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm text-muted-foreground">
                    {statusLabels[result.status]}
                  </span>
                  <NotificationDetailsDialog notification={result} triggerLabel="Ver" triggerSize="sm" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Pesquisa;
