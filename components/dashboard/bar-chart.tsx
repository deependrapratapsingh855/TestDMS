import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

interface ChartPoint {
  label: string;
  value: number;
}

export function BarChartCard({ title, description, data }: { title: string; description: string; data: ChartPoint[] }) {
  const max = Math.max(...data.map((item) => item.value), 1);

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex h-56 items-end gap-3">
          {data.map((item) => (
            <div key={item.label} className="flex h-full flex-1 flex-col justify-end gap-2">
              <div
                className="min-h-2 rounded-t-md bg-primary/85 transition-all"
                style={{ height: `${Math.max((item.value / max) * 100, 8)}%` }}
                title={`${item.label}: ${item.value}`}
              />
              <div className="truncate text-center text-xs text-muted-foreground">{item.label}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
