'use client';

import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { findModule, reports, uiScreens } from '@dms/shared';
import { Download, Filter, Plus, Search, Upload } from 'lucide-react';
import { getModuleRecords } from '../../lib/api';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Tabs } from '../ui/tabs';

export function ModuleWorkspace({ slug }: { slug: string }) {
  const [view, setView] = useState('Table');
  const module = findModule(slug);
  const screen = uiScreens.find((item) => item.module === slug);
  const { data, isLoading } = useQuery({
    queryKey: ['module-records', slug],
    queryFn: () => getModuleRecords(slug)
  });

  const moduleReports = useMemo(() => reports.filter((report) => report.module === slug).slice(0, 6), [slug]);

  if (!module || !screen) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Module not found</CardTitle>
          <CardDescription>The requested module is not registered in the DMS catalog.</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const records = data?.data ?? [];

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 xl:flex-row xl:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{module.domain}</Badge>
            {module.workflows?.map((workflow) => (
              <Badge key={workflow} variant="info">
                {workflow}
              </Badge>
            ))}
          </div>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">{module.name}</h1>
          <p className="mt-1 max-w-4xl text-sm leading-6 text-muted-foreground">{module.summary}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline">
            <Upload className="h-4 w-4" />
            Import
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4" />
            Export
          </Button>
          <Button>
            <Plus className="h-4 w-4" />
            New
          </Button>
        </div>
      </div>

      <section className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <Card>
          <CardHeader className="gap-3">
            <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
              <div>
                <CardTitle>{screen.title} Workspace</CardTitle>
                <CardDescription>{screen.description}</CardDescription>
              </div>
              <Tabs tabs={['Table', 'Kanban', 'Analytics']} value={view} onChange={setView} />
            </div>
            <div className="flex flex-col gap-2 md:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input className="pl-9" placeholder={`Search ${module.name.toLowerCase()}...`} />
              </div>
              <Button variant="outline">
                <Filter className="h-4 w-4" />
                Filters
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {view === 'Table' && (
              <Table>
                <TableHeader>
                  <TableRow>
                    {screen.tableColumns.map((column) => (
                      <TableHead key={column} className={column === 'Actions' || column === 'Value' ? 'text-right' : undefined}>
                        {column}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading
                    ? Array.from({ length: 5 }).map((_, index) => (
                        <TableRow key={index}>
                          <TableCell colSpan={screen.tableColumns.length}>
                            <div className="h-8 animate-pulse rounded-md bg-muted" />
                          </TableCell>
                        </TableRow>
                      ))
                    : records.map((record: any) => (
                        <TableRow key={record.id}>
                          <TableCell className="font-medium">{record.code}</TableCell>
                          <TableCell>{record.name}</TableCell>
                          <TableCell>
                            <Badge variant={record.status === 'Pending' ? 'warning' : record.status === 'Closed' ? 'neutral' : 'default'}>
                              {record.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{record.owner ?? 'System'}</TableCell>
                          <TableCell>{record.territory}</TableCell>
                          <TableCell className="text-right">₹{Number(record.value ?? 0).toLocaleString('en-IN')}</TableCell>
                          <TableCell>{new Date(record.updatedAt).toLocaleDateString()}</TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="sm">
                              Open
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                </TableBody>
              </Table>
            )}

            {view === 'Kanban' && (
              <div className="grid gap-3 md:grid-cols-3">
                {['Pending', 'Active', 'Closed'].map((status) => (
                  <div key={status} className="rounded-lg border bg-muted/40 p-3">
                    <div className="mb-3 flex items-center justify-between">
                      <p className="font-medium">{status}</p>
                      <Badge variant="neutral">{records.filter((record: any) => record.status === status).length}</Badge>
                    </div>
                    <div className="space-y-2">
                      {records
                        .filter((record: any) => record.status === status)
                        .map((record: any) => (
                          <div key={record.id} className="rounded-md border bg-card p-3 shadow-sm">
                            <p className="text-sm font-medium">{record.name}</p>
                            <p className="mt-1 text-xs text-muted-foreground">{record.code}</p>
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {view === 'Analytics' && (
              <div className="grid gap-3 sm:grid-cols-3">
                {['Records', 'Open Value', 'SLA Health'].map((label, index) => (
                  <div key={label} className="rounded-lg border bg-background p-4">
                    <p className="text-sm text-muted-foreground">{label}</p>
                    <p className="mt-2 text-2xl font-semibold">{index === 0 ? records.length : index === 1 ? '₹12.8L' : '94%'}</p>
                    <p className="mt-1 text-xs text-muted-foreground">Updated in real time</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Features</CardTitle>
              <CardDescription>Configured capabilities for this module.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {module.features.map((feature) => (
                <Badge key={feature} variant="neutral">
                  {feature}
                </Badge>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Reports</CardTitle>
              <CardDescription>Operational and analytics exports.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {(moduleReports.length ? moduleReports : reports.slice(0, 4)).map((report) => (
                <div key={report.code} className="rounded-md border p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium">{report.name}</p>
                    <Badge variant="info">{report.category}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{report.exportFormats.join(', ')}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Screen Contract</CardTitle>
              <CardDescription>Expected controls for product-grade UX.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {screen.components.map((component) => (
                <div key={component} className="rounded-md bg-muted px-3 py-2 text-sm">
                  {component}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
