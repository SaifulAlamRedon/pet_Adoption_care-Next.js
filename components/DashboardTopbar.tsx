'use client';

import { Bell, ChevronDown, PawPrint } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { getUser } from '@/lib/auth';
import type { Seller } from '@/types';

const titles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/dashboard/pets': 'My Listings',
  '/dashboard/applications': 'Adoption Requests',
  '/dashboard/payments': 'Payment Records',
};

export default function DashboardTopbar() {
  const pathname = usePathname();
  const [user, setUser] = useState<Seller | null>(null);
  useEffect(() => setUser(getUser()), []);

  const title = useMemo(() => {
    if (pathname === '/dashboard/pets/new') return 'Add New Pet';
    if (/^\/dashboard\/pets\/[^/]+$/.test(pathname)) return 'Edit Pet';
    return titles[pathname] ?? 'Dashboard';
  }, [pathname]);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-base-700 bg-white/90 px-6 pl-16 backdrop-blur lg:px-8 lg:pl-8">
      <div className="flex items-center gap-2 text-sm text-base-400"><PawPrint className="h-4 w-4 text-brand" /><span>Seller portal</span><span aria-hidden="true">/</span><strong className="font-semibold text-base-200">{title}</strong></div>
      <div className="flex items-center gap-3"><button aria-label="Notifications" className="rounded-lg p-2 text-base-400 transition hover:bg-base-800 hover:text-base-200"><Bell className="h-5 w-5" /></button><div className="hidden items-center gap-2 border-l border-base-700 pl-3 sm:flex"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">{user?.name?.slice(0, 1).toUpperCase() ?? 'U'}</span><span className="max-w-32 truncate text-sm font-medium text-base-200">{user?.name ?? 'Account'}</span><ChevronDown className="h-4 w-4 text-base-400" /></div></div>
    </header>
  );
}
