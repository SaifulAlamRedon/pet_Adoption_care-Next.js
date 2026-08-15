// SSR: Server-Side Rendered landing page
import Link from 'next/link';
import { PawPrint, Heart, Shield, Zap, ArrowRight, Star } from 'lucide-react';

// SSR: Fetch stats on the server side
async function getPublicStats() {
  try {
    // In production, you'd call your API. Here we return placeholder for public page.
    return { sellers: 120, pets: 340, adoptions: 89 };
  } catch {
    return { sellers: 0, pets: 0, adoptions: 0 };
  }
}

const features = [
  {
    icon: PawPrint,
    title: 'List Your Pets',
    desc: 'Create beautiful profiles for your pets with photos, descriptions, and adoption fees.',
  },
  {
    icon: Heart,
    title: 'Receive Applications',
    desc: 'Review adoption applications from caring families and approve the perfect match.',
  },
  {
    icon: Shield,
    title: 'Secure Payments',
    desc: 'Track adoption fees and payments with a full transaction history.',
  },
  {
    icon: Zap,
    title: 'Instant Notifications',
    desc: 'Get email alerts for new applications, approvals, and account activity.',
  },
];

export default async function HomePage() {
  const stats = await getPublicStats(); // SSR data fetch

  return (
    <div className="min-h-screen bg-base-900">
      {/* ── Navbar ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-base-800 bg-base-900/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PawPrint className="text-ember w-6 h-6" />
            <span className="font-display font-bold text-xl text-base-50">PetSellers</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-base-300 hover:text-base-50 font-medium text-sm transition-colors px-4 py-2">
              Sign In
            </Link>
            <Link href="/register" className="btn-primary text-sm py-2.5 px-5">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative pt-40 pb-32 px-6 overflow-hidden">
        {/* background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-ember/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto text-center animate-fade-up">
          <div className="inline-flex items-center gap-2 bg-ember/10 border border-ember/20 text-ember text-sm font-medium px-4 py-2 rounded-full mb-8">
            <Star className="w-3.5 h-3.5" />
            Trusted by 120+ pet sellers
          </div>
          <h1 className="font-display text-6xl md:text-7xl font-bold leading-tight mb-6">
            Find{' '}
            <span className="text-gradient font-italic italic">loving homes</span>
            <br />for your pets
          </h1>
          <p className="text-base-300 text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            The complete platform for pet sellers. Manage listings, review adoption applications,
            and process payments — all in one beautiful dashboard.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register" className="btn-primary flex items-center gap-2 text-base py-3.5 px-8">
              Start Selling <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/dashboard" className="btn-secondary flex items-center gap-2 text-base py-3.5 px-8">
              View Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats ── (SSR rendered values) */}
      <section className="py-16 border-y border-base-800">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-3 gap-8 text-center">
          {[
            { label: 'Registered Sellers', value: `${stats.sellers}+` },
            { label: 'Pets Listed', value: `${stats.pets}+` },
            { label: 'Successful Adoptions', value: `${stats.adoptions}+` },
          ].map((s) => (
            <div key={s.label}>
              <p className="font-display text-4xl font-bold text-gradient mb-2">{s.value}</p>
              <p className="text-base-400 text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4">
              Everything you need to{' '}
              <span className="text-gradient">succeed</span>
            </h2>
            <p className="text-base-400 max-w-xl mx-auto">
              A complete toolkit for responsible pet sellers and adoption facilitators.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="card p-6 hover:border-ember/40 hover:shadow-glow transition-all duration-300 group"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-ember/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-ember/20 transition-colors">
                  <f.icon className="w-6 h-6 text-ember" />
                </div>
                <h3 className="font-display font-semibold text-lg text-base-50 mb-2">{f.title}</h3>
                <p className="text-base-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="card p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-ember-gradient opacity-5" />
            <div className="relative">
              <PawPrint className="w-12 h-12 text-ember mx-auto mb-6" />
              <h2 className="font-display text-4xl font-bold mb-4">
                Ready to find your pets<br />their perfect families?
              </h2>
              <p className="text-base-400 mb-8">
                Join hundreds of sellers already using PetSellers to manage their adoption listings.
              </p>
              <Link href="/register" className="btn-primary inline-flex items-center gap-2">
                Create Free Account <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-base-800 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <PawPrint className="text-ember w-5 h-5" />
            <span className="font-display font-bold text-base-50">PetSellers</span>
          </div>
          <p className="text-base-500 text-sm">© 2025 PetSellers. All rights reserved.</p>
          <div className="flex gap-6 text-base-500 text-sm">
            <Link href="/sellers" className="hover:text-base-300 transition-colors">Browse Sellers</Link>
            <Link href="/login" className="hover:text-base-300 transition-colors">Sign In</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
