'use client'; // CSR: filter/search is interactive

import { useState, useCallback, useRef } from 'react';
import { Search, Cat, Filter } from 'lucide-react';
import PetCard from '@/components/PetCard';
import { getPets, extractListData } from '@/lib/axios';
import type { Pet } from '@/types';

interface Props {
  initialPets: Pet[];
  initialFilters: { species?: string; status?: string };
}

export default function PetsClientView({ initialPets, initialFilters }: Props) {
  const [pets, setPets] = useState<Pet[]>(initialPets);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const requestId = useRef(0);
  const [filters, setFilters] = useState({
    species: initialFilters.species || '',
    status: initialFilters.status || '',
    search: '',
  });

  const fetchPets = useCallback(async (newFilters: typeof filters) => {
    const currentRequestId = requestId.current + 1;
    requestId.current = currentRequestId;
    setLoading(true);
    setError('');
    try {
      // Axios Call #3 (CSR variant): GET /sellers/pets with client-side filters
      const res = await getPets({ species: newFilters.species || undefined, status: newFilters.status || undefined });
      if (currentRequestId === requestId.current) {
        setPets(extractListData<Pet>(res.data, ['pets']));
      }
    } catch (err) {
      console.error(err);
      if (currentRequestId === requestId.current) setError('Could not refresh your pet listings.');
    } finally {
      if (currentRequestId === requestId.current) setLoading(false);
    }
  }, []);

  const handleFilterChange = (key: string, value: string) => {
    const updated = { ...filters, [key]: value };
    setFilters(updated);
    fetchPets(updated);
  };

  const displayed = filters.search
    ? pets.filter(
        (p) =>
          p.name.toLowerCase().includes(filters.search.toLowerCase()) ||
          p.species.toLowerCase().includes(filters.search.toLowerCase()) ||
          p.breed.toLowerCase().includes(filters.search.toLowerCase()),
      )
    : pets;

  return (
    <div className="space-y-5">
      {/* Filters */}
      <div className="card p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-base-500" />
          <input
            type="text"
            placeholder="Search pets…"
            value={filters.search}
            onChange={(e) => setFilters((p) => ({ ...p, search: e.target.value }))}
            className="input-base pl-9 py-2 text-sm"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-base-500" />
          <select
            value={filters.species}
            onChange={(e) => handleFilterChange('species', e.target.value)}
            className="input-base py-2 text-sm w-36"
          >
            <option value="">All species</option>
            <option value="dog">Dog</option>
            <option value="cat">Cat</option>
            <option value="bird">Bird</option>
            <option value="rabbit">Rabbit</option>
            <option value="other">Other</option>
          </select>
          <select
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            className="input-base py-2 text-sm w-36"
          >
            <option value="">All status</option>
            <option value="available">Available</option>
            <option value="adopted">Adopted</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      {error ? (
        <div className="card p-8 text-center text-red-500">{error}</div>
      ) : loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card h-64 animate-pulse-soft bg-base-800" />
          ))}
        </div>
      ) : displayed.length === 0 ? (
        <div className="card p-16 text-center">
          <Cat className="w-14 h-14 text-base-700 mx-auto mb-4" />
          <p className="text-base-400 font-medium">No pets found</p>
          <p className="text-base-500 text-sm mt-1">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayed.map((pet) => (
            <div key={pet.id} className="animate-fade-up">
              <PetCard pet={pet} onUpdate={() => fetchPets(filters)} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
