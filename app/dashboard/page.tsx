// SSR: Server-Side Rendered dashboard overview
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Cat, FileText, CreditCard, Plus, ArrowRight, Clock } from 'lucide-react';
import { getServerToken } from '@/lib/server-auth';
import { getPets, getApplications, getPayments, extractListData } from '@/lib/axios';
import { formatDisplayDate } from '@/lib/date';
import StatsCard from '@/components/StatsCard';
import type { Pet, Application, Payment } from '@/types';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const token = getServerToken();
  if (!token) redirect('/login');

  // SSR data fetching — all three in parallel
  let pets: Pet[] = [];
  let applications: Application[] = [];
  let payments: Payment[] = [];
  let hasFetchError = false;

  try {
    const [petsRes, appsRes, paymentsRes] = await Promise.allSettled([
      getPets({ limit: 100 }, token),
      getApplications({ limit: 100 }, token),
      getPayments({ limit: 100 }, token),
    ]);
    if (petsRes.status === 'fulfilled') pets = extractListData<Pet>(petsRes.value.data, ['pets']); else hasFetchError = true;
    if (appsRes.status === 'fulfilled') applications = extractListData<Application>(appsRes.value.data, ['applications']); else hasFetchError = true;
    if (paymentsRes.status === 'fulfilled') payments = extractListData<Payment>(paymentsRes.value.data, ['payments']); else hasFetchError = true;
  } catch {
    hasFetchError = true;
  }

  const availablePets = pets.filter((p) => p.status === 'available').length;
  const pendingApps = applications.filter((a) => a.status === 'pending').length;
  const totalRevenue = payments
    .filter((p) => p.status === 'completed')
    .reduce((sum, p) => sum + Number(p.amount), 0);

  const recentPets = pets.slice(0, 3);
  const recentApps = applications.slice(0, 4);

  return (
    <div className="space-y-8 animate-fade-in">
      {hasFetchError && <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">Some dashboard data could not be loaded. Refresh the page to try again.</div>}
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Seller dashboard</p>
          <h1 className="dashboard-heading font-display text-4xl font-bold">Welcome back</h1>
          <p className="mt-1 max-w-xl text-sm text-base-300">Manage your pets, applications, and payments from one place.</p>
        </div>
        <Link href="/dashboard/pets/new" className="btn-primary hidden items-center gap-2 px-5 py-3 text-sm sm:flex">
          <Plus className="w-4 h-4" />
          Add Pet
        </Link>
      </div>

      {/* Stats — SSR rendered */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard label="Total Pets" value={pets.length} icon={Cat} color="brand" />
        <StatsCard label="Available" value={availablePets} icon={Cat} color="green" trend="Active" />
        <StatsCard label="Pending Apps" value={pendingApps} icon={FileText} color="amber" />
        <StatsCard
          label="Revenue"
          value={`$${totalRevenue.toFixed(0)}`}
          icon={CreditCard}
          color="blue"
        />
      </div>

      <section>
        <div className="mb-3">
          <h2 className="dashboard-heading font-display text-xl font-semibold">Quick actions</h2>
          <p className="mt-1 text-sm text-base-400">Common tasks for managing your seller account.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <Link href="/dashboard/pets/new" className="card flex items-center gap-3 p-4 transition hover:-translate-y-0.5 hover:shadow-glow">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><Plus className="h-5 w-5" /></span>
            <span><strong className="block text-sm text-base-100">Add a pet</strong><small className="text-xs text-base-400">Create a new listing</small></span>
          </Link>
          <Link href="/dashboard/applications" className="card flex items-center gap-3 p-4 transition hover:-translate-y-0.5 hover:shadow-glow">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-50 text-pink-600"><FileText className="h-5 w-5" /></span>
            <span><strong className="block text-sm text-base-100">Review applications</strong><small className="text-xs text-base-400">Check adoption requests</small></span>
          </Link>
          <Link href="/dashboard/payments" className="card flex items-center gap-3 p-4 transition hover:-translate-y-0.5 hover:shadow-glow">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600"><CreditCard className="h-5 w-5" /></span>
            <span><strong className="block text-sm text-base-100">View payments</strong><small className="text-xs text-base-400">Track transaction records</small></span>
          </Link>
        </div>
      </section>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Pets */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-semibold text-base-50">Recent Pets</h2>
            <Link href="/dashboard/pets" className="text-brand text-sm flex items-center gap-1 hover:gap-2 transition-all">
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          {recentPets.length === 0 ? (
            <div className="text-center py-8">
              <Cat className="w-10 h-10 text-base-600 mx-auto mb-3" />
              <p className="text-base-500 text-sm">No pets listed yet</p>
              <Link href="/dashboard/pets/new" className="text-brand text-sm mt-2 inline-block">
                Add your first pet
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentPets.map((pet) => (
                <Link
                  key={pet.id}
                  href={`/dashboard/pets/${pet.id}`}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-indigo-50 transition-colors group"
                >
                  <div>
                    <p className="text-base-100 font-medium text-sm">{pet.name}</p>
                    <p className="text-base-500 text-xs">{pet.species} · {pet.breed}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={pet.status === 'available' ? 'badge-available' : 'badge-adopted'}>
                      {pet.status}
                    </span>
                    <ArrowRight className="w-4 h-4 text-base-600 group-hover:text-base-400 transition-colors" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Recent Applications */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-semibold text-base-50">Recent Applications</h2>
            <Link href="/dashboard/applications" className="text-brand text-sm flex items-center gap-1 hover:gap-2 transition-all">
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          {recentApps.length === 0 ? (
            <div className="text-center py-8">
              <FileText className="w-10 h-10 text-base-600 mx-auto mb-3" />
              <p className="text-base-500 text-sm">No applications received yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentApps.map((app) => (
                <div key={app.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-indigo-50 transition-colors">
                  <div>
                    <p className="text-base-100 font-medium text-sm">{app.applicantName}</p>
                    <p className="text-base-500 text-xs flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatDisplayDate(app.createdAt)}
                    </p>
                  </div>
                  <span className={`badge-${app.status}`}>{app.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
