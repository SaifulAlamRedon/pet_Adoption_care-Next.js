'use client'; // CSR: edit form

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AlertTriangle, ChevronLeft, Loader2, Save, ToggleLeft, ToggleRight, Trash2, X } from 'lucide-react';
import { updatePet, updatePetStatus, deletePet } from '@/lib/axios';
import type { Pet } from '@/types';

interface Props { pet: Pet }

export default function PetEditForm({ pet }: Props) {
  const router = useRouter();
  const [form, setForm] = useState({
    name: pet.name,
    age: String(pet.age),
    species: pet.species,
    breed: pet.breed,
    gender: pet.gender,
    description: pet.description,
    adoptionFee: String(pet.adoptionFee),
  });
  const [status, setStatus] = useState(pet.status);
  const [saving, setSaving] = useState(false);
  const [toggling, setToggling] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setError(''); setSuccess('');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true); setError(''); setSuccess('');
    try {
      // Axios Call #6: PUT /sellers/pets/:id — full update
      await updatePet(pet.id, {
        name: form.name,
        age: parseFloat(form.age),
        species: form.species,
        breed: form.breed,
        gender: form.gender,
        description: form.description,
        adoptionFee: parseFloat(form.adoptionFee),
      });
      setSuccess('Pet listing updated successfully!');
    } catch (err: any) {
      const msg = err.response?.data?.message;
      setError(Array.isArray(msg) ? msg.join(', ') : msg || 'Failed to update.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async () => {
    setToggling(true);
    try {
      const newStatus = status === 'available' ? 'adopted' : 'available';
      // Axios Call #7: PATCH /sellers/pets/:id/status
      await updatePetStatus(pet.id, newStatus);
      setStatus(newStatus);
      setSuccess(`Status updated to "${newStatus}"`);
    } catch {
      setError('Failed to update status.');
    } finally {
      setToggling(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      // Axios Call #8: DELETE /sellers/pets/:id
      await deletePet(pet.id);
      router.push('/dashboard/pets');
    } catch {
      setError('Failed to delete pet.');
      setDeleting(false);
      setConfirmingDelete(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <Link href="/dashboard/pets" className="inline-flex items-center gap-1.5 text-base-400 hover:text-base-200 text-sm mb-4 transition-colors">
          <ChevronLeft className="w-4 h-4" />
          Back to Pets
        </Link>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-base-50">{pet.name}</h1>
            <p className="text-base-400 mt-1">Edit listing · ID #{pet.id}</p>
          </div>
          {/* Status toggle */}
          <button
            onClick={handleToggleStatus}
            disabled={toggling}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all ${
              status === 'available'
                ? 'border-green-800 text-green-400 hover:bg-green-900/20'
                : 'border-base-600 text-base-400 hover:bg-base-700'
            }`}
          >
            {toggling ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : status === 'available' ? (
              <ToggleRight className="w-4 h-4" />
            ) : (
              <ToggleLeft className="w-4 h-4" />
            )}
            {status}
          </button>
        </div>
      </div>

      <div className="card p-8">
        {success && (
          <div className="bg-green-900/30 border border-green-800 text-green-400 text-sm rounded-lg px-4 py-3 mb-5">
            {success}
          </div>
        )}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3 mb-5">
            {error}
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="text-base-300 text-sm font-medium block mb-2">Pet Name</label>
              <input type="text" name="name" value={form.name} onChange={handleChange} required className="input-base" />
            </div>
            <div>
              <label className="text-base-300 text-sm font-medium block mb-2">Age (years)</label>
              <input type="number" name="age" value={form.age} onChange={handleChange} required min={0} step={0.5} className="input-base" />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="text-base-300 text-sm font-medium block mb-2">Species</label>
              <input type="text" name="species" value={form.species} onChange={handleChange} required className="input-base" />
            </div>
            <div>
              <label className="text-base-300 text-sm font-medium block mb-2">Breed</label>
              <input type="text" name="breed" value={form.breed} onChange={handleChange} required className="input-base" />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="text-base-300 text-sm font-medium block mb-2">Gender</label>
              <select name="gender" value={form.gender} onChange={handleChange} className="input-base">
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <div>
              <label className="text-base-300 text-sm font-medium block mb-2">Adoption Fee ($)</label>
              <input type="number" name="adoptionFee" value={form.adoptionFee} onChange={handleChange} required min={0} className="input-base" />
            </div>
          </div>
          <div>
            <label className="text-base-300 text-sm font-medium block mb-2">Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={4} maxLength={500} className="input-base resize-none" />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setConfirmingDelete(true)}
              disabled={deleting}
              className="px-4 py-3 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2 text-sm"
            >
              {deleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
              Delete
            </button>
            <button type="submit" disabled={saving} className="btn-primary flex-1 flex items-center justify-center gap-2">
              {saving ? (
                <><Loader2 className="w-4 h-4 animate-spin" />Saving…</>
              ) : (
                <><Save className="w-4 h-4" />Save Changes</>
              )}
            </button>
          </div>
        </form>
      </div>
      {confirmingDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-base-50/40 p-4">
          <div role="dialog" aria-modal="true" aria-labelledby="delete-pet-title" className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between"><AlertTriangle className="h-6 w-6 text-red-600" /><button aria-label="Close confirmation" onClick={() => setConfirmingDelete(false)} className="text-base-500 hover:text-base-50"><X className="h-5 w-5" /></button></div>
            <h2 id="delete-pet-title" className="mt-4 font-display text-xl font-bold text-base-50">Delete {pet.name}?</h2>
            <p className="mt-2 text-sm text-base-400">This action permanently removes the listing and cannot be undone.</p>
            <div className="mt-6 flex justify-end gap-3"><button onClick={() => setConfirmingDelete(false)} className="btn-secondary px-4 py-2 text-sm">Cancel</button><button onClick={handleDelete} disabled={deleting} className="btn-danger px-4 py-2 text-sm disabled:opacity-50">{deleting ? 'Deleting…' : 'Delete listing'}</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
