import Link from 'next/link';
import { modules } from '@dms/shared';
import { Badge } from '../ui/badge';

export function MobileModuleNav() {
  return (
    <nav className="mb-4 flex gap-2 overflow-x-auto pb-1 lg:hidden" aria-label="Module navigation">
      <Link href="/dashboard">
        <Badge variant="info">Dashboard</Badge>
      </Link>
      {modules
        .filter((module) => module.slug !== 'dashboard')
        .map((module) => (
          <Link href={`/modules/${module.slug}`} key={module.slug}>
            <Badge variant="neutral" className="whitespace-nowrap">
              {module.name}
            </Badge>
          </Link>
        ))}
    </nav>
  );
}
