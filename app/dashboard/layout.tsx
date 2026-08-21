import { redirect } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import { getServerToken } from '@/lib/server-auth';

export const dynamic = 'force-dynamic';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const token = getServerToken();

  if (!token) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 flex">
      <Sidebar />
      <main className="flex-1 min-h-screen overflow-y-auto">
        <div className="max-w-7xl mx-auto p-6 lg:p-8 pt-16 lg:pt-8">
          {children}
        </div>
      </main>
    </div>
  );
}
