import { redirect } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import DashboardTopbar from '@/components/DashboardTopbar';
import { getServerToken } from '@/lib/server-auth';

export const dynamic = 'force-dynamic';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const token = getServerToken();

  if (!token) {
    redirect('/login');
  }

  return (
    <div className="dashboard-shell min-h-screen flex">
      <Sidebar />
      <main className="flex-1 min-h-screen overflow-y-auto">
        <DashboardTopbar />
        <div className="max-w-7xl mx-auto p-6 pb-28 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
