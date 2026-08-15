'use client'; // CSR: interactive form

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, Loader2, PawPrint } from 'lucide-react';
import { createPet } from '@/lib/axios';

const SPECIES = ['dog', 'cat', 'bird', 'rabbit', 'hamster', 'fish', 'reptile', 'other'];
const GENDERS = ['male', 'female'];

export default function NewPetPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: '', age: '', species: '', breed: '',
    gender: '', description: '', adoptionFee: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      // Axios Call #5: POST /sellers/pets
      await createPet({
        name: form.name,
        age: parseFloat(form.age),
        species: form.species,
        breed: form.breed,
        gender: form.gender,
        description: form.description,
        adoptionFee: parseFloat(form.adoptionFee),
      });
      router.push('/dashboard/pets');
    } catch (err: any) {
      const msg = err.response?.data?.message;
      setError(Array.isArray(msg) ? msg.join(', ') : msg || 'Failed to create pet listing.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <Link href="/dashboard/pets" className="inline-flex items-center gap-1.5 text-base-400 hover:text-base-200 text-sm mb-4 transition-colors">
          <ChevronLeft className="w-4 h-4" />
          Back to Pets
        </Link>
        <h1 className="font-display text-3xl font-bold text-base-50">Add New Pet</h1>
        <p className="text-base-400 mt-1">Create a listing to find your pet a loving home</p>
      </div>

      <div className="card p-8">
        {error && (
          <div className="bg-red-900/30 border border-red-800 text-red-400 text-sm rounded-lg px-4 py-3 mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Row 1: Name + Age */}
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="text-base-300 text-sm font-medium block mb-2">Pet Name *</label>
              <input
                type="text" name="name" value={form.name} onChange={handleChange}
                placeholder="e.g. Buddy" required maxLength={100}
                className="input-base"
              />
            </div>
            <div>
              <label className="text-base-300 text-sm font-medium block mb-2">Age (years) *</label>
              <input
                type="number" name="age" value={form.age} onChange={handleChange}
                placeholder="e.g. 2" required min={0} step={0.5}
                className="input-base"
              />
            </div>
          </div>

          {/* Row 2: Species + Breed */}
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="text-base-300 text-sm font-medium block mb-2">Species *</label>
              <select name="species" value={form.species} onChange={handleChange} required className="input-base">
                <option value="">Select species…</option>
                {SPECIES.map((s) => (
                  <option key={s} value={s} className="capitalize">{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-base-300 text-sm font-medium block mb-2">Breed *</label>
              <input
                type="text" name="breed" value={form.breed} onChange={handleChange}
                placeholder="e.g. Golden Retriever" required maxLength={50}
                className="input-base"
              />
            </div>
          </div>

          {/* Row 3: Gender + Adoption Fee */}
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="text-base-300 text-sm font-medium block mb-2">Gender *</label>
              <select name="gender" value={form.gender} onChange={handleChange} required className="input-base">
                <option value="">Select gender…</option>
                {GENDERS.map((g) => (
                  <option key={g} value={g}>{g.charAt(0).toUpperCase() + g.slice(1)}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-base-300 text-sm font-medium block mb-2">Adoption Fee ($) *</label>
              <input
                type="number" name="adoptionFee" value={form.adoptionFee} onChange={handleChange}
                placeholder="e.g. 150" required min={0} step={1}
                className="input-base"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="text-base-300 text-sm font-medium block mb-2">Description *</label>
            <textarea
              name="description" value={form.description} onChange={handleChange}
              placeholder="Tell adopters about this pet's personality, habits, and what makes them special…"
              required maxLength={500} rows={4}
              className="input-base resize-none"
            />
            <p className="text-base-500 text-xs mt-1 text-right">{form.description.length}/500</p>
          </div>

          <div className="flex gap-3 pt-2">
            <Link href="/dashboard/pets" className="btn-secondary flex-1 text-center">
              Cancel
            </Link>
            <button type="submit" disabled={loading} className="btn-primary flex-1 flex items-center justify-center gap-2">
              {loading ? (
                <><Loader2 className="w-4 h-4 animate-spin" />Creating…</>
              ) : (
                <><PawPrint className="w-4 h-4" />Create Listing</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
