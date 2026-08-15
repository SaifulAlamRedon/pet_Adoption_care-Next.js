// SSR: Dynamic route — /dashboard/pets/[petId]
import { redirect, notFound } from 'next/navigation';
import { getServerToken } from '@/lib/server-auth';
import { getPet } from '@/lib/axios';
import PetEditForm from './PetEditForm';

export const dynamic = 'force-dynamic';

interface Props {
  params: { petId: string };
}

export default async function PetDetailPage({ params }: Props) {
  const token = getServerToken();
  if (!token) redirect('/login');

  const petId = parseInt(params.petId);
  if (isNaN(petId)) notFound();

  let pet = null;
  try {
    // Axios Call #4: GET /sellers/pets/:id — SSR
    const res = await getPet(petId, token);
    pet = res.data;
  } catch (e: any) {
    if (e?.response?.status === 404) notFound();
    redirect('/dashboard/pets');
  }

  return (
    <div className="max-w-2xl animate-fade-in">
      <PetEditForm pet={pet} />
    </div>
  );
}
