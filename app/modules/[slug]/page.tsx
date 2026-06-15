import { AppShell } from '../../../components/layout/app-shell';
import { ModuleWorkspace } from '../../../components/modules/module-workspace';

export default async function ModulePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return (
    <AppShell>
      <ModuleWorkspace slug={slug} />
    </AppShell>
  );
}