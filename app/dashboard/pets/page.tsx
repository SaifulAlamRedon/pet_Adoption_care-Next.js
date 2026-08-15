// SSR: Server-Side Rendered pets page with filter support
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { getServerToken } from '@/lib/server-auth';
import { getPets, extractListData } from '@/lib/axios';
import type { Pet } from '@/types';
import PetsClientView from './PetsClientView';

export const dynamic = 'force-dynamic';

interface SearchParams {
  species?: string;
  status?: string;
  page?: string;
}

// SSR: page receives searchParams from URL
export default async function PetsPage({ searchParams }: { searchParams: SearchParams }) {
  const token = getServerToken();
  if (!token) redirect('/login');

  let pets: Pet[] = [];
  let error = '';

  try {
    // Axios Call #3: GET /sellers/pets — SSR fetch with filters from URL
    const res = await getPets(
      {
        species: searchParams.species,
        status: searchParams.status,
        page: searchParams.page ? parseInt(searchParams.page) : 1,
        limit: 12,
      },
      token,
    );
    pets = extractListData<Pet>(res.data, ['pets']);
  } catch (e: any) {
    error = e?.message || 'Failed to load pets';
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-base-50">My Pets</h1>
          <p className="text-base-400 mt-1">{pets.length} listing{pets.length !== 1 ? 's' : ''}</p>
        </div>
        <Link href="/dashboard/pets/new" className="btn-primary flex items-center gap-2 text-sm py-2.5 px-5">
          <Plus className="w-4 h-4" />
          Add Pet
        </Link>
      </div>

      {error ? (
        <div className="card p-6 text-red-400">{error}</div>
      ) : (
        <PetsClientView initialPets={pets} initialFilters={searchParams} />
      )}
    </div>
  );
}
