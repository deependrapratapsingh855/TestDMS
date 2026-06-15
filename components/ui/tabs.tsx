'use client';

import * as React from 'react';
import { cn } from '../../lib/utils';

export function Tabs({ tabs, value, onChange }: { tabs: string[]; value: string; onChange: (value: string) => void }) {
  return (
    <div className="inline-flex rounded-md border bg-muted p-1">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => onChange(tab)}
          className={cn(
            'rounded-sm px-3 py-1.5 text-sm font-medium text-muted-foreground transition',
            value === tab && 'bg-background text-foreground shadow-sm'
          )}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
