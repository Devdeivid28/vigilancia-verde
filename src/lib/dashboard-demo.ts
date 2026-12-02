// Aggregate examples only: these are not persisted notification records.
export const demoStatus = [
  { name: 'Pendentes', value: 12, fill: 'hsl(var(--status-pending))' },
  { name: 'Respondidas', value: 34, fill: 'hsl(var(--status-completed))' },
  { name: 'Arquivadas', value: 89, fill: 'hsl(var(--status-archived))' },
];
export const demoMonthly = [
  { month: 'Jul', total: 15 }, { month: 'Ago', total: 18 },
  { month: 'Set', total: 22 }, { month: 'Out', total: 20 },
  { month: 'Nov', total: 27 }, { month: 'Dez', total: 33 },
];
export const demoTypes = [
  { name: 'Tecnovigilância', total: 38 }, { name: 'Farmacovigilância', total: 29 },
  { name: 'Hemovigilância', total: 18 }, { name: 'Quedas', total: 14 },
  { name: 'Saneantes', total: 12 }, { name: 'Identificação', total: 9 },
  { name: 'Lesão de Pele', total: 8 }, { name: 'Cirurgia Segura', total: 7 },
];
export const demoSectors = [
  { name: 'UTI', total: 42 }, { name: 'Emergência', total: 28 },
  { name: 'Centro Cirúrgico', total: 24 }, { name: 'Pediatria', total: 19 },
  { name: 'Demais setores', total: 22 },
];
export const demoTotal = demoStatus.reduce((total, item) => total + item.value, 0);
