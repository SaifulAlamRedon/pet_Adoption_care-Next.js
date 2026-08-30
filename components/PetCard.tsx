'use client';

import Link from 'next/link';
import { AlertTriangle, Edit, Trash2, ToggleLeft, ToggleRight, MapPin, X } from 'lucide-react';
import type { Pet } from '@/types';
import { updatePetStatus, deletePet } from '@/lib/axios';
import { useState } from 'react';

interface PetCardProps {
  pet: Pet;
  onUpdate?: () => void;
}

export default function PetCard({ pet, onUpdate }: PetCardProps) {
  const [loading, setLoading] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Toggle available/adopted status
  const handleStatusToggle = async () => {
    setLoading(true);
    setError(null);

    try {
      const newStatus =
        pet.status === 'available' ? 'adopted' : 'available';

      // PATCH request
      await updatePetStatus(pet.id, newStatus);

      // Refresh parent data
      onUpdate?.();
    } catch (err) {
      setError('Could not update this listing. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Delete pet
  const handleDelete = async () => {
    setLoading(true);
    setError(null);

    try {
      // DELETE request
      await deletePet(pet.id);

      // Refresh parent data
      onUpdate?.();
    } catch (err) {
      setError('Could not remove this listing. Please try again.');
    } finally {
      setLoading(false);
      setConfirmingDelete(false);
    }
  };

  return (
    <div className="card relative overflow-hidden group hover:-translate-y-1 hover:shadow-glow transition-all duration-300">
      {/* Top status strip */}
      <div
        className={`h-2 w-full ${
          pet.status === 'available'
            ? 'bg-gradient-to-r from-green-600 to-emerald-500'
            : 'bg-gradient-to-r from-slate-400 to-slate-500'
        }`}
      />

      <div className="p-5">
        {/* Status + Fee */}
        <div className="flex items-start justify-between mb-3">
          <span
            className={
              pet.status === 'available'
                ? 'badge-available'
                : 'badge-adopted'
            }
          >
            {pet.status}
          </span>

          <span className="text-brand font-semibold text-sm">
            ${Number(pet.adoptionFee).toFixed(0)}
          </span>
        </div>

        {/* Pet Name */}
        <h3 className="font-display font-semibold text-lg text-base-50 mb-1">
          {pet.name}
        </h3>

        {/* Pet Details */}
        <div className="flex items-center gap-1.5 text-base-400 text-xs mb-3">
          <MapPin className="w-3 h-3" />
          {pet.species} • {pet.breed} • {pet.gender}
        </div>

        {/* Description */}
        <p className="text-base-400 text-sm line-clamp-2 leading-relaxed mb-4">
          {pet.description}
        </p>

        {/* Metadata */}
        <div className="grid grid-cols-2 gap-2 text-xs text-base-500 mb-5">
          <span>
            Age: {pet.age} yr{pet.age !== 1 ? 's' : ''}
          </span>

          <span>ID: #{pet.id}</span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Edit */}
          <Link
            href={`/dashboard/pets/${pet.id}`}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg border border-base-700 hover:bg-base-800 text-base-300 text-xs font-medium transition-colors"
          >
            <Edit className="w-3.5 h-3.5" />
            Edit
          </Link>

          {/* Toggle Status */}
          <button
            onClick={handleStatusToggle}
            disabled={loading}
            title="Toggle adoption status"
            className="p-2 rounded-lg border border-base-700 hover:bg-base-800 text-base-300 transition-colors disabled:opacity-50"
          >
            {pet.status === 'available' ? (
              <ToggleRight className="w-4 h-4 text-green-500" />
            ) : (
              <ToggleLeft className="w-4 h-4 text-base-500" />
            )}
          </button>

          {/* Delete */}
          <button
            onClick={() => setConfirmingDelete(true)}
            disabled={loading}
            className="p-2 rounded-lg border border-red-200 hover:bg-red-50 text-red-600 transition-colors disabled:opacity-50"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
        {error && <p role="alert" className="mt-3 text-xs font-medium text-red-700">{error}</p>}
      </div>
      {confirmingDelete && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-base-900/30 p-4">
          <div role="dialog" aria-modal="true" aria-labelledby={`delete-title-${pet.id}`} className="w-full max-w-xs rounded-2xl bg-white p-5 shadow-xl">
            <div className="flex items-start justify-between gap-4"><AlertTriangle className="h-5 w-5 text-red-600" /><button aria-label="Close confirmation" onClick={() => setConfirmingDelete(false)} className="text-base-500 hover:text-base-900"><X className="h-5 w-5" /></button></div>
            <h4 id={`delete-title-${pet.id}`} className="mt-3 font-display text-lg font-bold text-base-50">Remove {pet.name}?</h4>
            <p className="mt-1 text-sm text-base-500">This listing will be permanently removed.</p>
            <div className="mt-5 flex justify-end gap-2"><button onClick={() => setConfirmingDelete(false)} className="btn-secondary px-3 py-2 text-sm">Cancel</button><button onClick={handleDelete} disabled={loading} className="btn-danger px-3 py-2 text-sm disabled:opacity-50">{loading ? 'Removing…' : 'Remove'}</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
