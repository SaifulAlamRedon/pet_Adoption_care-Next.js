'use client'; // CSR: approve/reject interactions

import { useState } from 'react';
import { Check, X, Clock, Mail, Phone, FileText, ChevronDown, ChevronUp } from 'lucide-react';
import { updateApplicationStatus } from '@/lib/axios';
import { formatDisplayDate } from '@/lib/date';
import type { Application } from '@/types';

interface Props { initialApplications: Application[] }

export default function ApplicationsClientView({ initialApplications }: Props) {
  const [apps, setApps] = useState<Application[]>(initialApplications);
  const [expanded, setExpanded] = useState<number | null>(null);
  const [loading, setLoading] = useState<number | null>(null);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');

  const handleStatusChange = async (appId: number, status: 'approved' | 'rejected') => {
    setLoading(appId);
    try {
      // Axios Call #10: PATCH /sellers/applications/:id
      await updateApplicationStatus(appId, { status });
      setApps((prev) => prev.map((a) => (a.id === appId ? { ...a, status } : a)));
    } catch (err) {
      console.error('Failed to update application', err);
    } finally {
      setLoading(null);
    }
  };

  const filtered = filter === 'all' ? apps : apps.filter((a) => a.status === filter);

  const statusCounts = {
    all: apps.length,
    pending: apps.filter((a) => a.status === 'pending').length,
    approved: apps.filter((a) => a.status === 'approved').length,
    rejected: apps.filter((a) => a.status === 'rejected').length,
  };

  return (
    <div className="space-y-5">
      {/* Filter tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {(['all', 'pending', 'approved', 'rejected'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              filter === f
                ? 'bg-ember text-white shadow-ember'
                : 'bg-base-800 border border-base-700 text-base-400 hover:text-base-200'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
            <span className={`text-xs px-1.5 py-0.5 rounded-full ${filter === f ? 'bg-white/20' : 'bg-base-700'}`}>
              {statusCounts[f]}
            </span>
          </button>
        ))}
      </div>

      {/* Applications list */}
      {filtered.length === 0 ? (
        <div className="card p-16 text-center">
          <FileText className="w-14 h-14 text-base-700 mx-auto mb-4" />
          <p className="text-base-400">No {filter === 'all' ? '' : filter} applications found</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((app) => (
            <div key={app.id} className="card overflow-hidden hover:border-base-600 transition-all">
              {/* Main row */}
              <div className="p-5 flex items-center gap-4">
                {/* Avatar initial */}
                <div className="w-10 h-10 rounded-full bg-ember/15 border border-ember/30 flex items-center justify-center text-ember font-semibold text-sm flex-shrink-0">
                  {app.applicantName.charAt(0).toUpperCase()}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-base-100 font-medium">{app.applicantName}</p>
                    <span className={`badge-${app.status}`}>{app.status}</span>
                  </div>
                  <p className="text-base-500 text-xs mt-0.5 flex items-center gap-3">
                    <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{app.applicantEmail}</span>
                    {app.applicantPhone && (
                      <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{app.applicantPhone}</span>
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-base-500 text-xs flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {formatDisplayDate(app.createdAt)}
                  </span>

                  {app.status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleStatusChange(app.id, 'approved')}
                        disabled={loading === app.id}
                        className="p-2 rounded-lg bg-green-900/30 border border-green-800 text-green-400 hover:bg-green-900/50 transition-colors"
                        title="Approve"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleStatusChange(app.id, 'rejected')}
                        disabled={loading === app.id}
                        className="p-2 rounded-lg bg-red-900/30 border border-red-800 text-red-400 hover:bg-red-900/50 transition-colors"
                        title="Reject"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </>
                  )}

                  <button
                    onClick={() => setExpanded(expanded === app.id ? null : app.id)}
                    className="p-2 rounded-lg hover:bg-base-700 text-base-500 transition-colors"
                  >
                    {expanded === app.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Expanded reason */}
              {expanded === app.id && (
                <div className="px-5 pb-5 border-t border-base-700 pt-4 animate-fade-in">
                  <p className="text-base-400 text-xs font-medium uppercase tracking-wide mb-2">Adoption Reason</p>
                  <p className="text-base-300 text-sm leading-relaxed bg-base-900/50 rounded-lg p-3">
                    {app.reason || 'No reason provided.'}
                  </p>
                  <div className="mt-3 flex gap-4 text-xs text-base-500">
                    <span>Pet ID: #{app.petId}</span>
                    <span>App ID: #{app.id}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
