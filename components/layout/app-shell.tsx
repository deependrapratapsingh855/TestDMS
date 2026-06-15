import { Sidebar } from './sidebar';
import { Topbar } from './topbar';
import { MobileModuleNav } from './mobile-module-nav';

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <Sidebar />
        <div className="min-w-0 flex-1">
          <Topbar />
          <main className="mx-auto w-full max-w-[1600px] px-4 py-5 lg:px-6">
            <MobileModuleNav />
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
