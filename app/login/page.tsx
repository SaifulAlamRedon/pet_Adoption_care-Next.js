'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { PawPrint, Eye, EyeOff, Loader2, Mail, Lock } from 'lucide-react';
import { loginSeller } from '@/lib/axios';
import { clearAuth, setAuth } from '@/lib/auth';
import {
  loginSellerSchema,
  type LoginSellerFormData,
} from '@/lib/validation/auth';

type LoginFieldErrors = Partial<Record<keyof LoginSellerFormData, string>>;

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState<LoginSellerFormData>({
    email: '',
    password: '',
  });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<LoginFieldErrors>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[name as keyof LoginSellerFormData];
      return next;
    });
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = loginSellerSchema.safeParse(form);

    if (!result.success) {
      const flattenedErrors = result.error.flatten().fieldErrors;

      setFieldErrors({
        email: flattenedErrors.email?.[0],
        password: flattenedErrors.password?.[0],
      });

      return;
    }

    setLoading(true);
    setError('');
    setFieldErrors({});

    try {
      clearAuth();

      const res = await loginSeller({
        email: result.data.email,
        password: result.data.password,
      });

      const { access_token, seller } = res.data;

      setAuth(
        access_token,
        seller || {
          id: 0,
          name: '',
          email: result.data.email,
          phone: '',
        }
      );

      router.push('/dashboard');
    } catch (err: any) {
      const message = err.response?.data?.message;
      const networkCode = err.code as string | undefined;

      if (networkCode === 'ERR_NETWORK' || !err.response) {
        setError('Cannot reach the backend server at http://localhost:3002. Please start the backend and try again.');
      } else if (Array.isArray(message)) {
        setError(message.join(', '));
      } else if (typeof message === 'string' && message.trim()) {
        setError(message);
      } else if (typeof err.response?.data?.error === 'string' && err.response.data.error.trim()) {
        setError(err.response.data.error);
      } else if (err.response?.status === 401) {
        setError('Email or password did not match this backend account. If this is a fresh local backend, register the account again.');
      } else {
        setError('Login failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 flex items-center justify-center p-6">
      {/* Background glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-indigo-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <PawPrint className="text-indigo-600 w-8 h-8" />
            <span className="font-bold text-2xl text-gray-900">
              PetAdopt
            </span>
          </Link>

          <p className="text-gray-500 mt-2 text-sm">
            Sign in to your account
          </p>
        </div>

        {/* Card */}
        <div className="bg-white/85 border border-indigo-100 rounded-2xl p-8 shadow-xl shadow-indigo-100/60">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            Welcome back
          </h1>

          {error && (
            <div className="bg-red-900/30 border border-red-800 text-red-400 text-sm rounded-lg px-4 py-3 mb-5">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* EMAIL */}
            <div>
              <label className="text-gray-700 text-sm font-medium block mb-2">
                Email address
              </label>

              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  aria-invalid={!!fieldErrors.email}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                    fieldErrors.email ? 'border-red-500' : 'border-gray-700'
                  }`}
                />
              </div>

              {fieldErrors.email && (
                <p className="mt-2 text-sm text-red-400">{fieldErrors.email}</p>
              )}
            </div>

            {/* PASSWORD */}
            <div>
              <label className="text-gray-700 text-sm font-medium block mb-2">
                Password
              </label>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />

                <input
                  type={showPw ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Password"
                  required
                  aria-invalid={!!fieldErrors.password}
                  className={`w-full pl-10 pr-10 py-2.5 rounded-xl border bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                    fieldErrors.password ? 'border-red-500' : 'border-gray-700'
                  }`}
                />

                <button
                  type="button"
                  onClick={() => setShowPw((p) => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                >
                  {showPw ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>

              {fieldErrors.password && (
                <p className="mt-2 text-sm text-red-400">{fieldErrors.password}</p>
              )}
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-pink-500 hover:opacity-90 text-white py-2.5 rounded-xl font-medium shadow-lg shadow-indigo-200 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <p className="text-gray-500 text-sm text-center mt-6">
            Don&apos;t have an account?{' '}
            <Link
              href="/register"
              className="text-indigo-600 hover:text-pink-500 font-medium"
            >
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
