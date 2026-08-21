'use client';

import { useCallback, useEffect, useState } from 'react';
import { Loader2, Plus, CreditCard, X, DollarSign, TrendingUp } from 'lucide-react';
import { createPayment, getPayments, extractListData } from '@/lib/axios';
import { formatDisplayDate } from '@/lib/date';
import {
  createPaymentFormSchema,
  PAYMENT_STATUS_OPTIONS,
  type CreatePaymentFormInput,
} from '@/lib/validation/dashboard';
import type { Payment } from '@/types';

type PaymentFieldErrors = Partial<Record<keyof CreatePaymentFormInput, string>>;

const initialForm: CreatePaymentFormInput = {
  petId: '',
  amount: '',
  status: 'completed',
  transactionId: '',
};

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [pageError, setPageError] = useState('');
  const [formError, setFormError] = useState('');
  const [success, setSuccess] = useState('');
  const [fieldErrors, setFieldErrors] = useState<PaymentFieldErrors>({});
  const [form, setForm] = useState<CreatePaymentFormInput>(initialForm);

  const fetchPayments = useCallback(async () => {
    setLoading(true);
    setPageError('');

    try {
      const res = await getPayments({ limit: 50 });
      setPayments(extractListData<Payment>(res.data, ['payments']));
    } catch (err) {
      console.error(err);
      setPageError('Failed to load payment history.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchPayments();
  }, [fetchPayments]);

  const handleFormClose = () => {
    setShowForm(false);
    setFormError('');
    setFieldErrors({});
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        name === 'status'
          ? (value as CreatePaymentFormInput['status'])
          : value,
    }));
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[name as keyof CreatePaymentFormInput];
      return next;
    });
    setFormError('');
  };

  const getInputClassName = (fieldName: keyof CreatePaymentFormInput) =>
    `input-base ${fieldErrors[fieldName] ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = createPaymentFormSchema.safeParse(form);

    if (!result.success) {
      const flattenedErrors = result.error.flatten().fieldErrors;

      setFieldErrors({
        petId: flattenedErrors.petId?.[0],
        amount: flattenedErrors.amount?.[0],
        status: flattenedErrors.status?.[0],
        transactionId: flattenedErrors.transactionId?.[0],
      });
      setFormError('Please fix the highlighted fields and try again.');
      return;
    }

    setSubmitting(true);
    setFormError('');
    setFieldErrors({});

    try {
      await createPayment(result.data);
      setSuccess('Payment recorded successfully!');
      setForm(initialForm);
      handleFormClose();
      await fetchPayments();
      setTimeout(() => setSuccess(''), 4000);
    } catch (err: any) {
      const msg = err.response?.data?.message;
      setFormError(Array.isArray(msg) ? msg.join(', ') : msg || 'Failed to record payment.');
    } finally {
      setSubmitting(false);
    }
  };

  const totalRevenue = payments
    .filter((payment) => payment.status === 'completed')
    .reduce((sum, payment) => sum + Number(payment.amount), 0);
  const pendingRevenue = payments
    .filter((payment) => payment.status === 'pending')
    .reduce((sum, payment) => sum + Number(payment.amount), 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-base-50">Payments</h1>
          <p className="text-base-400 mt-1">Track adoption fees and transactions</p>
        </div>
        <button
          onClick={() => {
            setShowForm(true);
            setFormError('');
            setFieldErrors({});
          }}
          className="btn-primary flex items-center gap-2 text-sm py-2.5 px-5"
        >
          <Plus className="w-4 h-4" />
          Record Payment
        </button>
      </div>

      {success && (
        <div className="bg-green-900/30 border border-green-800 text-green-400 text-sm rounded-xl px-4 py-3">
          {success}
        </div>
      )}

      {pageError && (
        <div className="bg-red-900/30 border border-red-800 text-red-400 text-sm rounded-xl px-4 py-3">
          {pageError}
        </div>
      )}

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          {
            label: 'Total Revenue',
            value: `$${totalRevenue.toFixed(2)}`,
            icon: DollarSign,
            color: 'text-green-400',
          },
          {
            label: 'Pending',
            value: `$${pendingRevenue.toFixed(2)}`,
            icon: TrendingUp,
            color: 'text-amber-400',
          },
          {
            label: 'Transactions',
            value: payments.length,
            icon: CreditCard,
            color: 'text-ember',
          },
        ].map((summary) => (
          <div key={summary.label} className="card p-5 flex items-center gap-4 hover:-translate-y-0.5 transition-transform">
            <div className={`w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center ${summary.color}`}>
              <summary.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-base-50">{summary.value}</p>
              <p className="text-base-400 text-xs">{summary.label}</p>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="card w-full max-w-md p-6 animate-fade-up shadow-2xl shadow-indigo-200/60">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-xl font-bold text-base-50">Record Payment</h2>
              <button
                onClick={handleFormClose}
                className="p-1.5 rounded-lg hover:bg-base-700 text-base-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div className="bg-red-900/30 border border-red-800 text-red-400 text-sm rounded-lg px-4 py-3 mb-4">
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-base-300 text-sm font-medium block mb-2">Pet ID *</label>
                  <input
                    type="number"
                    name="petId"
                    value={form.petId}
                    onChange={handleChange}
                    placeholder="e.g. 5"
                    min={1}
                    aria-invalid={!!fieldErrors.petId}
                    className={getInputClassName('petId')}
                  />
                  {fieldErrors.petId && <p className="mt-2 text-sm text-red-400">{fieldErrors.petId}</p>}
                </div>
                <div>
                  <label className="text-base-300 text-sm font-medium block mb-2">Amount ($) *</label>
                  <input
                    type="number"
                    name="amount"
                    value={form.amount}
                    onChange={handleChange}
                    placeholder="e.g. 150"
                    min={0}
                    step={0.01}
                    aria-invalid={!!fieldErrors.amount}
                    className={getInputClassName('amount')}
                  />
                  {fieldErrors.amount && <p className="mt-2 text-sm text-red-400">{fieldErrors.amount}</p>}
                </div>
              </div>

              <div>
                <label className="text-base-300 text-sm font-medium block mb-2">Status</label>
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  aria-invalid={!!fieldErrors.status}
                  className={getInputClassName('status')}
                >
                  {PAYMENT_STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </option>
                  ))}
                </select>
                {fieldErrors.status && <p className="mt-2 text-sm text-red-400">{fieldErrors.status}</p>}
              </div>

              <div>
                <label className="text-base-300 text-sm font-medium block mb-2">Transaction ID (optional)</label>
                <input
                  type="text"
                  name="transactionId"
                  value={form.transactionId}
                  onChange={handleChange}
                  placeholder="e.g. txn_abc123"
                  maxLength={100}
                  aria-invalid={!!fieldErrors.transactionId}
                  className={getInputClassName('transactionId')}
                />
                {fieldErrors.transactionId && (
                  <p className="mt-2 text-sm text-red-400">{fieldErrors.transactionId}</p>
                )}
              </div>

              <div className="flex gap-3 pt-1">
                <button type="button" onClick={handleFormClose} className="btn-secondary flex-1">
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary flex-1 flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    'Record'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="card overflow-hidden">
        <div className="p-5 border-b border-base-200">
          <h2 className="font-display font-semibold text-base-50">Transaction History</h2>
        </div>
        {loading ? (
          <div className="p-8 text-center text-base-500">
            <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2" />
            Loading payments...
          </div>
        ) : payments.length === 0 ? (
          <div className="p-16 text-center">
            <CreditCard className="w-12 h-12 text-base-700 mx-auto mb-3" />
            <p className="text-base-400">No payments recorded yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-base-500 text-xs uppercase tracking-wide border-b border-base-700">
                  <th className="px-5 py-3 text-left">ID</th>
                  <th className="px-5 py-3 text-left">Pet ID</th>
                  <th className="px-5 py-3 text-left">Amount</th>
                  <th className="px-5 py-3 text-left">Status</th>
                  <th className="px-5 py-3 text-left">Transaction</th>
                  <th className="px-5 py-3 text-left">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-base-700">
                {payments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-base-700/30 transition-colors">
                    <td className="px-5 py-4 text-base-400 text-sm">#{payment.id}</td>
                    <td className="px-5 py-4 text-base-300 text-sm">#{payment.petId}</td>
                    <td className="px-5 py-4 text-base-50 font-semibold text-sm">
                      ${Number(payment.amount).toFixed(2)}
                    </td>
                    <td className="px-5 py-4">
                      <span className={`badge-${payment.status}`}>{payment.status}</span>
                    </td>
                    <td className="px-5 py-4 text-base-400 text-sm font-mono">
                      {payment.transactionId || '-'}
                    </td>
                    <td className="px-5 py-4 text-base-500 text-sm">
                      {formatDisplayDate(payment.date)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
