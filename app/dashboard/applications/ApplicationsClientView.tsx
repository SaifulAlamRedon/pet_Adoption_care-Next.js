'use client';

import { useMemo, useState } from 'react';
import {
  Check,
  X,
  Clock3,
  Mail,
  Phone,
  FileText,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

import { updateApplicationStatus } from '@/lib/axios';
import { formatDisplayDate } from '@/lib/date';
import type { Application } from '@/types';

type FilterType = 'all' | 'pending' | 'approved' | 'rejected';

interface Props {
  initialApplications: Application[];
}

export default function ApplicationsClientView({
  initialApplications,
}: Props) {
  const [applications, setApplications] =
    useState<Application[]>(initialApplications);

  const [openCard, setOpenCard] = useState<number | null>(null);
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [error, setError] = useState('');

  const [activeFilter, setActiveFilter] =
    useState<FilterType>('all');

  const changeStatus = async (
    id: number,
    nextStatus: 'approved' | 'rejected'
  ) => {
    try {
      setUpdatingId(id);
      setError('');

      await updateApplicationStatus(id, {
        status: nextStatus,
      });

      setApplications((prev) =>
        prev.map((item) => {
          if (item.id === id) {
            return {
              ...item,
              status: nextStatus,
            };
          }

          return item;
        })
      );
    } catch (error) {
      console.log(error);
      setError('Could not update application. Please try again.');
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredApplications = useMemo(() => {
    if (activeFilter === 'all') {
      return applications;
    }

    return applications.filter(
      (item) => item.status === activeFilter
    );
  }, [applications, activeFilter]);

  const counts = {
    all: applications.length,
    pending: applications.filter((x) => x.status === 'pending').length,
    approved: applications.filter((x) => x.status === 'approved').length,
    rejected: applications.filter((x) => x.status === 'rejected').length,
  };

  return (
    <div className="space-y-5">
      {error && <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>}
      {/* top filter buttons */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {(['all', 'pending', 'approved', 'rejected'] as FilterType[]).map(
          (item) => (
            <button
              key={item}
              onClick={() => setActiveFilter(item)}
              className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all whitespace-nowrap
              ${
                activeFilter === item
                  ? 'bg-ember text-white shadow-ember'
                  : 'border border-base-200 bg-white text-base-300 hover:border-indigo-200 hover:text-base-100'
              }`}
            >
              <span className="capitalize">{item}</span>

              <span
                className={`rounded-full px-1.5 py-0.5 text-xs ${
                  activeFilter === item
                    ? 'bg-white/20'
                    : 'bg-base-700'
                }`}
              >
                {counts[item]}
              </span>
            </button>
          )
        )}
      </div>

      {/* no data */}
      {filteredApplications.length < 1 ? (
        <div className="card p-14 text-center">
          <FileText className="mx-auto mb-4 h-12 w-12 text-base-700" />

          <p className="text-base-400">
            No applications found
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredApplications.map((app) => {
            const isOpen = openCard === app.id;

            return (
              <div
                key={app.id}
                className="card overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-glow"
              >
                <div className="flex items-center gap-4 p-5">
                  {/* profile circle */}
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-ember/30 bg-ember/10 text-sm font-semibold text-ember">
                    {app.applicantName?.[0]?.toUpperCase()}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-medium text-base-100">
                        {app.applicantName}
                      </h4>

                      <span className={`badge-${app.status}`}>
                        {app.status}
                      </span>
                    </div>

                    <div className="mt-1 flex flex-wrap gap-3 text-xs text-base-500">
                      <span className="flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        {app.applicantEmail}
                      </span>

                      {app.applicantPhone && (
                        <span className="flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          {app.applicantPhone}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-shrink-0 items-center gap-2">
                    <span className="flex items-center gap-1 text-xs text-base-500">
                      <Clock3 className="h-3 w-3" />
                      {formatDisplayDate(app.createdAt)}
                    </span>

                    {app.status === 'pending' && (
                      <>
                        <button
                          title="Approve"
                          disabled={updatingId === app.id}
                          onClick={() =>
                            changeStatus(app.id, 'approved')
                          }
                          className="rounded-xl border border-teal-100 bg-teal-50 p-2 text-teal-600 transition-colors hover:bg-teal-100"
                        >
                          <Check className="h-4 w-4" />
                        </button>

                        <button
                          title="Reject"
                          disabled={updatingId === app.id}
                          onClick={() =>
                            changeStatus(app.id, 'rejected')
                          }
                          className="rounded-xl border border-red-100 bg-red-50 p-2 text-red-500 transition-colors hover:bg-red-100"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </>
                    )}

                    <button
                      onClick={() =>
                        setOpenCard(isOpen ? null : app.id)
                      }
                      aria-label={isOpen ? 'Collapse application details' : 'Expand application details'}
                      className="rounded-xl p-2 text-base-400 transition-colors hover:bg-indigo-50 hover:text-indigo-600"
                    >
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="border-t border-base-200 px-5 pt-4 pb-5">
                    <p className="mb-2 text-xs font-medium uppercase tracking-wide text-base-400">
                      Adoption Reason
                    </p>

                    <div className="rounded-xl bg-indigo-50 p-3 text-sm leading-relaxed text-base-100">
                      {app.reason || 'No reason added'}
                    </div>

                    <div className="mt-3 flex gap-4 text-xs text-base-500">
                      <span>Pet #{app.petId}</span>
                      <span>Application #{app.id}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
