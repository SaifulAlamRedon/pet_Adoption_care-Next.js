// SSR: Applications page with server-fetched data
import { redirect } from 'next/navigation';
import { getServerToken } from '@/lib/server-auth';
import { getApplications, extractListData } from '@/lib/axios';
import type { Application } from '@/types';
import ApplicationsClientView from './ApplicationsClientView';

export const dynamic = 'force-dynamic';

export default async function ApplicationsPage() {
  const token = getServerToken();
  if (!token) redirect('/login');

  let applications: Application[] = [];
  let error = '';

  try {
    const res = await getApplications({ limit: 50 }, token);
    applications = extractListData<Application>(res.data, ['applications']);
  } catch (e: any) {
    error = e?.message || 'Failed to fetch applications';
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="font-display text-3xl font-bold text-base-50">
          Applications
        </h1>
        <p className="text-base-400 mt-1">
          {applications.length} total ·{' '}
          {applications.filter((a) => a.status === 'pending').length} pending review
        </p>
      </div>

      {error ? (
        <div className="card p-6 text-red-400">{error}</div>
      ) : (
        <ApplicationsClientView initialApplications={applications} />
      )}
    </div>
  );
}
