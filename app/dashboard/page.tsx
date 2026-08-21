// SSR: Server-Side Rendered dashboard overview
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Cat, FileText, CreditCard, Plus, ArrowRight, Clock, PawPrint, Sparkles } from 'lucide-react';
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

  try {
    const [petsRes, appsRes, paymentsRes] = await Promise.allSettled([
      getPets({ limit: 100 }, token),
      getApplications({ limit: 100 }, token),
      getPayments({ limit: 100 }, token),
    ]);
    if (petsRes.status === 'fulfilled') pets = extractListData<Pet>(petsRes.value.data, ['pets']);
    if (appsRes.status === 'fulfilled') applications = extractListData<Application>(appsRes.value.data, ['applications']);
    if (paymentsRes.status === 'fulfilled') payments = extractListData<Payment>(paymentsRes.value.data, ['payments']);
  } catch {
    // fail gracefully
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
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-pink-500 p-7 text-white shadow-xl shadow-indigo-200/60 sm:p-9">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-indigo-100">
            <Sparkles className="h-4 w-4" />
            Seller workspace
          </div>
          <h1 className="font-display text-3xl font-bold sm:text-4xl">Make every pet story count.</h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-indigo-100 sm:text-base">
            Keep your listings fresh, review applications quickly, and stay on top of adoption activity.
          </p>
        </div>
        <PawPrint className="absolute -right-4 -bottom-8 h-44 w-44 rotate-12 text-white/10" />
      </div>

      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-base-50">Overview</h2>
          <p className="text-base-400 mt-1">A quick look at your adoption business</p>
        </div>
        <Link href="/dashboard/pets/new" className="btn-primary flex items-center gap-2 text-sm py-2.5 px-5">
          <Plus className="w-4 h-4" />
          Add Pet
        </Link>
      </div>

      {/* Stats — SSR rendered */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard label="Total Pets" value={pets.length} icon={Cat} color="ember" />
        <StatsCard label="Available" value={availablePets} icon={Cat} color="green" trend="+active" />
        <StatsCard label="Pending Apps" value={pendingApps} icon={FileText} color="amber" />
        <StatsCard
          label="Revenue"
          value={`$${totalRevenue.toFixed(0)}`}
          icon={CreditCard}
          color="blue"
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Pets */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-semibold text-base-50">Recent Pets</h2>
            <Link href="/dashboard/pets" className="text-ember text-sm flex items-center gap-1 hover:gap-2 transition-all">
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          {recentPets.length === 0 ? (
            <div className="text-center py-8">
              <Cat className="w-10 h-10 text-base-600 mx-auto mb-3" />
              <p className="text-base-500 text-sm">No pets listed yet</p>
              <Link href="/dashboard/pets/new" className="text-ember text-sm mt-2 inline-block">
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
            <Link href="/dashboard/applications" className="text-ember text-sm flex items-center gap-1 hover:gap-2 transition-all">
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
