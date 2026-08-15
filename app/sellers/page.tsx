// SSR: Server-Side Rendered all sellers list
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Users, Mail, Phone, ArrowRight, PawPrint } from 'lucide-react';
import { getServerToken } from '@/lib/server-auth';
import { getAllSellers, extractListData } from '@/lib/axios';
import type { Seller } from '@/types';

export const dynamic = 'force-dynamic';

export default async function SellersPage() {
  const token = getServerToken();
  if (!token) redirect('/login');

  let sellers: Seller[] = [];
  let error = '';

  try {
    // Axios Call #13: GET /sellers — SSR
    const res = await getAllSellers(token);
    sellers = extractListData<Seller>(res.data, ['sellers']);
  } catch (e: any) {
    error = e?.message || 'Failed to load sellers';
  }

  return (
    <div className="min-h-screen bg-base-900">
      {/* Navbar */}
      <nav className="sticky top-0 z-10 border-b border-base-800 bg-base-900/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PawPrint className="text-ember w-5 h-5" />
            <span className="font-display font-bold text-lg text-base-50">PetSellers</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="text-base-400 hover:text-base-200 text-sm transition-colors">
              Dashboard
            </Link>
            <Link href="/dashboard/pets/new" className="btn-primary text-sm py-2 px-4">
              Add Pet
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-10 space-y-8 animate-fade-in">
        <div>
          <h1 className="font-display text-4xl font-bold text-base-50">Pet Sellers</h1>
          <p className="text-base-400 mt-2">{sellers.length} registered sellers on the platform</p>
        </div>

        {error ? (
          <div className="card p-6 text-red-400">{error}</div>
        ) : sellers.length === 0 ? (
          <div className="card p-16 text-center">
            <Users className="w-14 h-14 text-base-700 mx-auto mb-4" />
            <p className="text-base-400">No sellers registered yet</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {sellers.map((seller, i) => (
              <Link
                key={seller.id}
                href={`/sellers/${seller.id}`}
                className="card p-6 hover:border-ember/40 hover:shadow-glow transition-all duration-300 group block"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-ember/15 border border-ember/20 flex items-center justify-center text-ember font-display font-bold text-lg">
                    {seller.name.charAt(0).toUpperCase()}
                  </div>
                  <ArrowRight className="w-4 h-4 text-base-600 group-hover:text-ember transition-colors" />
                </div>
                <h3 className="font-display font-semibold text-lg text-base-50 mb-3">{seller.name}</h3>
                <div className="space-y-1.5">
                  <p className="text-base-400 text-sm flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-base-500 flex-shrink-0" />
                    <span className="truncate">{seller.email}</span>
                  </p>
                  <p className="text-base-400 text-sm flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-base-500 flex-shrink-0" />
                    {seller.phone}
                  </p>
                </div>
                {seller.pets && (
                  <div className="mt-4 pt-4 border-t border-base-700 flex items-center gap-1.5 text-base-500 text-xs">
                    <PawPrint className="w-3.5 h-3.5" />
                    {seller.pets.length} pet{seller.pets.length !== 1 ? 's' : ''} listed
                  </div>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
