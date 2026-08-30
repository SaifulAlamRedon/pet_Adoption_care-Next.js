// SSR: Dynamic route — /sellers/[id]
import { redirect, notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, Mail, Phone, PawPrint, DollarSign } from 'lucide-react';
import { getServerToken } from '@/lib/server-auth';
import { getSellerById } from '@/lib/axios';
import type { Seller } from '@/types';

export const dynamic = 'force-dynamic';

interface Props { params: { id: string } }

export default async function SellerDetailPage({ params }: Props) {
  const token = getServerToken();
  if (!token) redirect('/login');

  const sellerId = parseInt(params.id);
  if (isNaN(sellerId)) notFound();

  let seller: Seller | null = null;
  try {
    // Axios Call #14: GET /sellers/:id — SSR dynamic route
    const res = await getSellerById(sellerId, token);
    seller = res.data;
  } catch (e: any) {
    if (e?.response?.status === 404) notFound();
    redirect('/sellers');
  }

  if (!seller) notFound();

  const pets = seller.pets || [];
  const availablePets = pets.filter((p) => p.status === 'available');

  return (
    <div className="min-h-screen bg-base-900">
      <div className="max-w-5xl mx-auto px-6 py-10 space-y-8 animate-fade-in">
        <Link href="/sellers" className="inline-flex items-center gap-1.5 text-base-400 hover:text-base-200 text-sm transition-colors">
          <ChevronLeft className="w-4 h-4" />
          Back to Sellers
        </Link>

        {/* Seller profile */}
        <div className="card p-8">
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 rounded-2xl bg-brand/10 border border-brand/20 flex items-center justify-center text-brand font-display font-bold text-3xl flex-shrink-0">
              {seller.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1">
              <h1 className="font-display text-3xl font-bold text-base-50 mb-1">{seller.name}</h1>
              <p className="text-base-400 text-sm mb-4">Seller ID: #{seller.id}</p>
              <div className="flex flex-wrap gap-4">
                <a href={`mailto:${seller.email}`} className="flex items-center gap-2 text-base-300 text-sm hover:text-brand transition-colors">
                  <Mail className="w-4 h-4 text-base-500" />
                  {seller.email}
                </a>
                <a href={`tel:${seller.phone}`} className="flex items-center gap-2 text-base-300 text-sm hover:text-brand transition-colors">
                  <Phone className="w-4 h-4 text-base-500" />
                  {seller.phone}
                </a>
              </div>
            </div>
            <div className="text-right">
              <p className="font-display text-3xl font-bold text-gradient">{pets.length}</p>
              <p className="text-base-400 text-sm">Total Pets</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Listed Pets', value: pets.length, icon: PawPrint },
            { label: 'Available', value: availablePets.length, icon: PawPrint },
            { label: 'Adopted', value: pets.length - availablePets.length, icon: PawPrint },
          ].map((s) => (
            <div key={s.label} className="card p-5 text-center">
              <p className="font-display text-2xl font-bold text-base-50 mb-1">{s.value}</p>
              <p className="text-base-400 text-xs">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Pets */}
        <div>
          <h2 className="font-display text-xl font-bold text-base-50 mb-4">Listed Pets</h2>
          {pets.length === 0 ? (
            <div className="card p-12 text-center">
              <PawPrint className="w-12 h-12 text-base-700 mx-auto mb-3" />
              <p className="text-base-400">This seller has no pets listed yet</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {pets.map((pet) => (
                <div key={pet.id} className="card p-5 hover:border-base-600 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <span className={pet.status === 'available' ? 'badge-available' : 'badge-adopted'}>
                      {pet.status}
                    </span>
                    <span className="text-brand font-semibold text-sm flex items-center gap-1">
                      <DollarSign className="w-3.5 h-3.5" />
                      {Number(pet.adoptionFee).toFixed(0)}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-base-50 mb-1">{pet.name}</h3>
                  <p className="text-base-500 text-xs">{pet.species} · {pet.breed} · {pet.gender}</p>
                  <p className="text-base-400 text-sm mt-2 line-clamp-2">{pet.description}</p>
                  <div className="mt-3 pt-3 border-t border-base-700 text-base-500 text-xs">
                    Age: {pet.age} yr{pet.age !== 1 ? 's' : ''}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
