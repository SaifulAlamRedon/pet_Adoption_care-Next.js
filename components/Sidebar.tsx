'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  PawPrint,
  LayoutDashboard,
  Cat,
  FileText,
  CreditCard,
  Users,
  LogOut,
  Plus,
  Menu,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { clearAuth, getUser } from '@/lib/auth';
import type { Seller } from '@/types';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/dashboard/pets', label: 'My Listings', icon: Cat },
  { href: '/dashboard/applications', label: 'Adoption Requests', icon: FileText },
  { href: '/dashboard/payments', label: 'Payment Records', icon: CreditCard },
  { href: '/sellers', label: 'Seller Directory', icon: Users },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<Seller | null>(null);

  useEffect(() => {
    setUser(getUser());
  }, []);

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  const handleLogout = () => {
    clearAuth();
    setUser(null);
    router.push('/login');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-6 py-5 border-b border-base-200">
        <div className="w-9 h-9 rounded-xl bg-brand flex items-center justify-center shadow-lg shadow-indigo-200">
          <PawPrint className="text-white w-5 h-5" />
        </div>
        <span className="font-display font-bold text-lg text-base-50">PetAdopt</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-6 space-y-1">
        {navItems.map(({ href, label, icon: Icon, exact }) => (
          <Link
            key={href}
            href={href}
            onClick={() => setMobileOpen(false)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
              isActive(href, exact)
                ? 'bg-brand text-white shadow-brand'
                : 'text-base-400 hover:text-base-50 hover:bg-base-800'
            }`}
          >
            <Icon className={`w-4 h-4 ${isActive(href, exact) ? 'text-white' : 'text-base-500 group-hover:text-brand'}`} />
            {label}
          </Link>
        ))}

        <div className="pt-4">
          <Link
            href="/dashboard/pets/new"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-brand border border-brand/30 hover:bg-brand/10 transition-all duration-200"
          >
            <Plus className="w-4 h-4" />
            Add Pet Listing
          </Link>
        </div>
      </nav>

      {/* User + Logout */}
      <div className="px-3 pb-6 space-y-2 border-t border-base-200 pt-4">
        {user && (
          <div className="px-3 py-3 rounded-xl bg-brand/5">
            <p className="text-base-200 text-sm font-medium truncate">{user.name}</p>
            <p className="text-base-500 text-xs truncate">{user.email}</p>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-base-400 hover:text-red-700 hover:bg-red-50 w-full transition-all duration-200"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-white/85 border-r border-base-200 h-screen sticky top-0">
        <SidebarContent />
      </aside>

      {/* Mobile toggle button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white border border-base-700 rounded-lg text-base-200 shadow-sm"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-64 bg-white border-r border-base-200 animate-slide-in">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-base-500 hover:text-base-50 hover:bg-base-800 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      <nav className="dashboard-nav fixed bottom-3 left-3 right-3 z-40 flex items-center justify-around rounded-3xl p-2 text-white shadow-xl shadow-emerald-950/20 lg:hidden">
        {navItems.slice(0, 4).map(({ href, label, icon: Icon, exact }) => (
          <Link
            key={href}
            href={href}
            className={`flex min-w-16 flex-col items-center gap-1 rounded-2xl px-3 py-2 text-[11px] font-semibold ${isActive(href, exact) ? 'bg-white/20' : 'text-white/70'}`}
          >
            <Icon className="h-4 w-4" />
            {label === 'Adoption Requests' ? 'Apps' : label === 'Payment Records' ? 'Pay' : label === 'My Listings' ? 'Pets' : 'Home'}
          </Link>
        ))}
      </nav>
    </>
  );
}
