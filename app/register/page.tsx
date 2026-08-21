'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {PawPrint,
  Eye,
  EyeOff,
  Loader2,
  Mail,
  Lock,
  User,
  Phone,
} from 'lucide-react';
import { registerSeller } from '@/lib/axios';
import { setAuth } from '@/lib/auth';
import {registerSellerSchema,type RegisterSellerFormData,}from '@/lib/validation/auth';

type RegisterFieldErrors = Partial<Record<keyof RegisterSellerFormData, string>>;

export default function RegisterPage() {
  const router = useRouter();

  const [form, setForm] = useState<RegisterSellerFormData>({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<RegisterFieldErrors>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[name as keyof RegisterSellerFormData];

      if (name === 'password' || name === 'confirmPassword') {
        delete next.confirmPassword;
      }

      return next;
    });

    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = registerSellerSchema.safeParse(form);

    if (!result.success) {
      const flattenedErrors = result.error.flatten().fieldErrors;

      setFieldErrors({
        name: flattenedErrors.name?.[0],
        email: flattenedErrors.email?.[0],
        phone: flattenedErrors.phone?.[0],
        password: flattenedErrors.password?.[0],
        confirmPassword: flattenedErrors.confirmPassword?.[0],
      });

      return;
    }

    setLoading(true);
    setError('');
    setFieldErrors({});

    try {
      const res = await registerSeller({
        name: result.data.name,
        email: result.data.email,
        phone: result.data.phone,
        password: result.data.password,
      });

      const { access_token, seller } = res.data;

      if (access_token) {
        setAuth(access_token, seller);
        router.push('/dashboard');
      } else {
        router.push('/login');
      }
    } catch (err: any) {
      const msg = err.response?.data?.message;
      if (err.code === 'ERR_NETWORK' || !err.response) {
        setError('Cannot reach the backend server. Please try again in a moment.');
      } else {
        setError(
          Array.isArray(msg) ? msg.join(', ') : msg || 'Registration failed.'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: 'name', label: 'Full Name', type: 'text', placeholder: 'username', icon: User },
    { name: 'email', label: 'Email Address', type: 'email', placeholder: '@example.com', icon: Mail },
    { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: '01XXXXXXXXX', icon: Phone },
  ] as const;

  const getInputClassName = (fieldName: keyof RegisterSellerFormData) =>
    `w-full py-2.5 rounded-xl border bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
      fieldErrors[fieldName] ? 'border-red-500' : 'border-gray-700'
    }`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 flex items-center justify-center p-6">

      {/* Glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-indigo-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">

        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <PawPrint className="text-indigo-600 w-8 h-8" />
            <span className="font-bold text-2xl text-gray-900">
              PetAdopt
            </span>
          </Link>

          <p className="text-gray-500 mt-2 text-sm">
            Create your seller account
          </p>
        </div>

        {/* Card */}
        <div className="bg-white/85 border border-indigo-100 rounded-2xl p-8 shadow-xl shadow-indigo-100/60">

          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            Get started
          </h1>

          {error && (
            <div className="bg-red-900/30 border border-red-800 text-red-400 text-sm rounded-lg px-4 py-3 mb-5">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">

            {/* Dynamic fields */}
            {fields.map(({ name, label, type, placeholder, icon: Icon }) => (
              <div key={name}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {label}
                </label>

                <div className="relative">
                  <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />

                  <input
                    type={type}
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    placeholder={placeholder}
                    required
                    aria-invalid={!!fieldErrors[name]}
                    className={`${getInputClassName(name)} pl-10 pr-4`}
                  />
                </div>

                {fieldErrors[name] && (
                  <p className="mt-2 text-sm text-red-400">{fieldErrors[name]}</p>
                )}
              </div>
            ))}

            {/* Password */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />

                <input
                  type={showPw ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Min 8 characters"
                  minLength={8}
                  required
                  aria-invalid={!!fieldErrors.password}
                  className={`${getInputClassName('password')} pl-10 pr-10`}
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

            {/* Confirm */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Confirm Password
              </label>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />

                <input
                  type={showPw ? 'text' : 'password'}
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Repeat your password"
                  required
                  aria-invalid={!!fieldErrors.confirmPassword}
                  className={`${getInputClassName('confirmPassword')} pl-10 pr-4`}
                />
              </div>

              {fieldErrors.confirmPassword && (
                <p className="mt-2 text-sm text-red-400">{fieldErrors.confirmPassword}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-pink-500 hover:opacity-90 text-white py-2.5 rounded-xl font-medium shadow-lg shadow-indigo-200 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Creating account...
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          <p className="text-gray-500 text-sm text-center mt-6">
            Already have an account?{' '}
            <Link
              href="/login"
              className="text-indigo-600 hover:text-pink-500 font-medium"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
