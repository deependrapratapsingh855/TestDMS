'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { modules } from '@dms/shared';
import { Boxes } from 'lucide-react';
import { cn } from '../../lib/utils';
import { iconMap } from './icon-map';

const navGroups = [
  { label: 'Command', domains: ['Analytics', 'Platform'] },
  { label: 'Network', domains: ['Sales', 'Experience'] },
  { label: 'Operations', domains: ['Operations', 'Finance'] },
  { label: 'Setup', domains: ['Master Data', 'Integration'] }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden h-screen w-72 shrink-0 border-r bg-card lg:block">
      <div className="flex h-16 items-center gap-3 border-b px-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Boxes className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-semibold leading-tight">DMS Enterprise</p>
          <p className="text-xs text-muted-foreground">Distributor control tower</p>
        </div>
      </div>
      <div className="scrollbar-thin h-[calc(100vh-4rem)] overflow-y-auto px-3 py-4">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-5">
            <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{group.label}</p>
            <div className="space-y-1">
              {modules
                .filter((module) => group.domains.includes(module.domain))
                .map((module) => {
                  const Icon = iconMap[module.icon as keyof typeof iconMap] ?? LayoutIconFallback;
                  const href = module.slug === 'dashboard' ? '/dashboard' : `/modules/${module.slug}`;
                  const active = pathname === href;
                  return (
                    <Link
                      href={href}
                      key={module.slug}
                      className={cn(
                        'flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground',
                        active && 'bg-primary/10 text-primary'
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="truncate">{module.name}</span>
                    </Link>
                  );
                })}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}

function LayoutIconFallback({ className }: { className?: string }) {
  return <Boxes className={className} />;
}
