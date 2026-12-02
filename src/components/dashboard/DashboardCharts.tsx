import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, XAxis, YAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { demoMonthly, demoStatus, demoTypes, demoTotal } from '@/lib/dashboard-demo';

export function DashboardCharts() {
  return (
    <>
      <div className="grid min-w-0 gap-8 lg:grid-cols-5">
        <section className="min-w-0 lg:col-span-3" aria-label="Evolução mensal das notificações">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div><h2 className="text-lg font-semibold">Evolução das notificações</h2><p className="mt-1 text-sm text-muted-foreground">Julho a dezembro de 2026</p></div>
            <span className="flex items-center gap-2 text-xs text-muted-foreground"><span className="h-2 w-2 rounded-full bg-primary" />Recebidas</span>
          </div>
          <ChartContainer config={{ total: { label: 'Notificações', color: 'hsl(var(--chart-1))' } }} className="h-[240px] w-full aspect-auto">
            <AreaChart data={demoMonthly} margin={{ top: 15, right: 12, left: -28, bottom: 0 }} accessibilityLayer>
              <CartesianGrid vertical={false} stroke="hsl(var(--border))" strokeDasharray="3 5" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tickMargin={12} />
              <YAxis axisLine={false} tickLine={false} allowDecimals={false} tickMargin={8} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area type="monotone" dataKey="total" stroke="var(--color-total)" fill="var(--color-total)" fillOpacity={0.09} strokeWidth={3} isAnimationActive={false} dot={{ r: 3, fill: 'var(--color-total)' }} />
            </AreaChart>
          </ChartContainer>
          <p className="sr-only">Julho: 15; agosto: 18; setembro: 22; outubro: 20; novembro: 27; dezembro: 33.</p>
        </section>
        <section className="min-w-0 lg:col-span-2 lg:border-l lg:pl-8" aria-label="Distribuição por status">
          <h2 className="text-lg font-semibold">Situação das notificações</h2>
          <p className="mt-1 text-sm text-muted-foreground">Distribuição dos {demoTotal} registros</p>
          <div className="relative mx-auto h-[190px] max-w-[240px]">
            <ChartContainer config={{ value: { label: 'Notificações' } }} className="h-full w-full aspect-auto">
              <PieChart accessibilityLayer>
                <ChartTooltip content={<ChartTooltipContent nameKey="name" hideLabel />} />
                <Pie data={demoStatus} dataKey="value" nameKey="name" innerRadius={58} outerRadius={78} paddingAngle={4} strokeWidth={0} isAnimationActive={false}>
                  {demoStatus.map(item => <Cell key={item.name} fill={item.fill} />)}
                </Pie>
              </PieChart>
            </ChartContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"><strong className="text-3xl font-semibold tabular-nums">{demoTotal}</strong><span className="text-xs text-muted-foreground">notificações</span></div>
          </div>
          <div className="space-y-2.5">
            {demoStatus.map((item, index) => <div key={item.name} className="flex items-center gap-2 text-sm"><span className={`h-2 w-2 rounded-full ${['bg-status-pending', 'bg-status-completed', 'bg-status-archived'][index]}`} /><span className="text-muted-foreground">{item.name}</span><strong className="ml-auto tabular-nums font-medium">{item.value}</strong><span className="w-10 text-right text-xs text-muted-foreground">{Math.round(item.value / demoTotal * 100)}%</span></div>)}
          </div>
        </section>
      </div>
      <section className="min-w-0" aria-label="Notificações por categoria">
        <div className="mb-4"><h2 className="text-lg font-semibold">Notificações por categoria</h2><p className="mt-1 text-sm text-muted-foreground">Volume de registros em cada área de vigilância</p></div>
        <ChartContainer config={{ total: { label: 'Notificações', color: 'hsl(var(--chart-2))' } }} className="h-[290px] w-full aspect-auto">
          <BarChart data={demoTypes} layout="vertical" margin={{ left: 0, right: 20, top: 0, bottom: 0 }} accessibilityLayer>
            <CartesianGrid horizontal={false} stroke="hsl(var(--border))" strokeDasharray="3 5" />
            <XAxis type="number" axisLine={false} tickLine={false} allowDecimals={false} />
            <YAxis dataKey="name" type="category" width={125} axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="total" fill="var(--color-total)" radius={[0, 4, 4, 0]} barSize={16} isAnimationActive={false} />
          </BarChart>
        </ChartContainer>
        <p className="sr-only">{demoTypes.map(item => `${item.name}: ${item.total}`).join('; ')}.</p>
      </section>
    </>
  );
}
