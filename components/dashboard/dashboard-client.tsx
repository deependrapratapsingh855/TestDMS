'use client';

import { useQuery } from '@tanstack/react-query';
import { AlertTriangle, Brain, Download, RefreshCw } from 'lucide-react';
import { getExecutiveDashboard } from '../../lib/api';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { BarChartCard } from './bar-chart';
import { KpiCard } from './kpi-card';

export function DashboardClient() {
  const { data, isLoading, refetch } = useQuery({
    queryKey: ['executive-dashboard'],
    queryFn: getExecutiveDashboard
  });

  if (isLoading || !data) {
    return (
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="h-28 animate-pulse rounded-lg border bg-muted" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-medium text-primary">Executive Dashboard</p>
          <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Distributor Management Control Tower</h1>
          <p className="mt-1 max-w-3xl text-sm text-muted-foreground">
            Live sales, stock, billing, collection, route, and retailer performance across the distribution network.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => refetch()}>
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
          <Button>
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {data.metrics.map((metric: any) => (
          <KpiCard key={metric.key} metric={metric} />
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
        <BarChartCard
          title="Sales Trend"
          description="Monthly revenue trend across primary and secondary sales."
          data={data.charts.salesTrend}
        />
        <Card>
          <CardHeader>
            <CardTitle>AI Dashboard Insights</CardTitle>
            <CardDescription>Prioritized recommendations for stock, credit, route, and demand actions.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.aiInsights.map((insight: string, index: number) => (
              <div key={insight} className="flex gap-3 rounded-md border bg-background p-3">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <Brain className="h-4 w-4" />
                </div>
                <div>
                  <Badge variant={index === 0 ? 'warning' : 'info'}>{index === 0 ? 'Action required' : 'Insight'}</Badge>
                  <p className="mt-2 text-sm leading-6">{insight}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Low Stock Products</CardTitle>
            <CardDescription>Expiry-aware and reorder-point driven stock alerts.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>SKU</TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead>Warehouse</TableHead>
                  <TableHead className="text-right">Available</TableHead>
                  <TableHead className="text-right">Reorder</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.alerts.lowStock.map((item: any) => (
                  <TableRow key={item.sku}>
                    <TableCell className="font-medium">{item.sku}</TableCell>
                    <TableCell>{item.product}</TableCell>
                    <TableCell>{item.warehouse}</TableCell>
                    <TableCell className="text-right text-destructive">{item.available}</TableCell>
                    <TableCell className="text-right">{item.reorderPoint}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Territory Performance</CardTitle>
            <CardDescription>Top zones by sales and growth.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.leaders.territories.map((territory: any) => (
              <div key={territory.name} className="flex items-center justify-between rounded-md border p-3">
                <div>
                  <p className="font-medium">{territory.name}</p>
                  <p className="text-sm text-muted-foreground">{territory.sales}</p>
                </div>
                <Badge>{territory.growth}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        <BarChartCard
          title="Collection Trend"
          description="Collection split by payment mode."
          data={data.charts.collectionTrend}
        />
        <Card>
          <CardHeader>
            <CardTitle>Distributor Performance</CardTitle>
            <CardDescription>Fill rate and sales contribution by distributor.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.leaders.distributors.map((distributor: any) => (
              <div key={distributor.name} className="flex items-center justify-between rounded-md border p-3">
                <div>
                  <p className="font-medium">{distributor.name}</p>
                  <p className="text-sm text-muted-foreground">{distributor.sales}</p>
                </div>
                <Badge variant="info">{distributor.fillRate} fill rate</Badge>
              </div>
            ))}
            <div className="flex items-start gap-2 rounded-md border border-amber-500/30 bg-amber-500/10 p-3 text-sm">
              <AlertTriangle className="mt-0.5 h-4 w-4 text-amber-600 dark:text-amber-300" />
              <p>Four distributors have pending claim settlement older than 14 days.</p>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
