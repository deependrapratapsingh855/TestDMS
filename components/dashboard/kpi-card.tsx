import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import type { DashboardMetric } from '@dms/shared';
import { Badge } from '../ui/badge';
import { Card, CardContent } from '../ui/card';

export function KpiCard({ metric }: { metric: DashboardMetric }) {
  const positive = metric.trend.startsWith('+') || metric.trend.startsWith('-') && metric.key === 'outstanding';

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm text-muted-foreground">{metric.label}</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight">{metric.value}</p>
          </div>
          <Badge variant={metric.tone === 'danger' ? 'danger' : metric.tone === 'warning' ? 'warning' : 'default'}>
            {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
            {metric.trend}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
