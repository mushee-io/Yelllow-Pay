import { DashboardClient } from '@/components/dashboard-client';

export default function DashboardPage({ searchParams }: { searchParams: { tab?: string } }) {
  const allowed = new Set(['assets', 'send', 'receive', 'link']);
  const initialTab = allowed.has(searchParams.tab || '') ? searchParams.tab : 'send';
  return <DashboardClient initialTab={initialTab} />;
}
