'use client'; // CSR: full client page for payments

import { useState, useEffect } from 'react';
import { Loader2, Plus, CreditCard, X, DollarSign, TrendingUp } from 'lucide-react';
import { createPayment, getPayments, extractListData } from '@/lib/axios';
import { formatDisplayDate } from '@/lib/date';
import type { Payment } from '@/types';

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [form, setForm] = useState({
    petId: '', amount: '', status: 'completed' as 'pending' | 'completed' | 'failed',
    transactionId: '',
  });

  // CSR: Fetch payments on mount
  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    setLoading(true);
    try {
      // Axios Call #12: GET /sellers/payments
      const res = await getPayments({ limit: 50 });
      setPayments(extractListData<Payment>(res.data, ['payments']));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true); setError('');
    try {
      // Axios Call #11: POST /sellers/payments
      await createPayment({
        petId: parseInt(form.petId),
        amount: parseFloat(form.amount),
        status: form.status,
        transactionId: form.transactionId || undefined,
      });
      setSuccess('Payment recorded successfully!');
      setShowForm(false);
      setForm({ petId: '', amount: '', status: 'completed', transactionId: '' });
      fetchPayments();
      setTimeout(() => setSuccess(''), 4000);
    } catch (err: any) {
      const msg = err.response?.data?.message;
      setError(Array.isArray(msg) ? msg.join(', ') : msg || 'Failed to record payment.');
    } finally {
      setSubmitting(false);
    }
  };

  const totalRevenue = payments.filter((p) => p.status === 'completed').reduce((s, p) => s + Number(p.amount), 0);
  const pendingRevenue = payments.filter((p) => p.status === 'pending').reduce((s, p) => s + Number(p.amount), 0);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-base-50">Payments</h1>
          <p className="text-base-400 mt-1">Track adoption fees and transactions</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2 text-sm py-2.5 px-5">
          <Plus className="w-4 h-4" />
          Record Payment
        </button>
      </div>

      {success && (
        <div className="bg-green-900/30 border border-green-800 text-green-400 text-sm rounded-xl px-4 py-3">
          {success}
        </div>
      )}

      {/* Summary cards */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Revenue', value: `$${totalRevenue.toFixed(2)}`, icon: DollarSign, color: 'text-green-400' },
          { label: 'Pending', value: `$${pendingRevenue.toFixed(2)}`, icon: TrendingUp, color: 'text-amber-400' },
          { label: 'Transactions', value: payments.length, icon: CreditCard, color: 'text-ember' },
        ].map((s) => (
          <div key={s.label} className="card p-5 flex items-center gap-4">
            <div className={`w-10 h-10 rounded-xl bg-base-700 flex items-center justify-center ${s.color}`}>
              <s.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-base-50">{s.value}</p>
              <p className="text-base-400 text-xs">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Record Payment Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="card w-full max-w-md p-6 animate-fade-up">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-xl font-bold text-base-50">Record Payment</h2>
              <button onClick={() => { setShowForm(false); setError(''); }} className="p-1.5 rounded-lg hover:bg-base-700 text-base-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            {error && (
              <div className="bg-red-900/30 border border-red-800 text-red-400 text-sm rounded-lg px-4 py-3 mb-4">{error}</div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-base-300 text-sm font-medium block mb-2">Pet ID *</label>
                  <input type="number" value={form.petId} onChange={(e) => setForm((p) => ({ ...p, petId: e.target.value }))}
                    placeholder="e.g. 5" required min={1} className="input-base" />
                </div>
                <div>
                  <label className="text-base-300 text-sm font-medium block mb-2">Amount ($) *</label>
                  <input type="number" value={form.amount} onChange={(e) => setForm((p) => ({ ...p, amount: e.target.value }))}
                    placeholder="e.g. 150" required min={0} step={0.01} className="input-base" />
                </div>
              </div>
              <div>
                <label className="text-base-300 text-sm font-medium block mb-2">Status</label>
                <select value={form.status} onChange={(e) => setForm((p) => ({ ...p, status: e.target.value as any }))} className="input-base">
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
              <div>
                <label className="text-base-300 text-sm font-medium block mb-2">Transaction ID (optional)</label>
                <input type="text" value={form.transactionId} onChange={(e) => setForm((p) => ({ ...p, transactionId: e.target.value }))}
                  placeholder="e.g. txn_abc123" maxLength={100} className="input-base" />
              </div>
              <div className="flex gap-3 pt-1">
                <button type="button" onClick={() => setShowForm(false)} className="btn-secondary flex-1">Cancel</button>
                <button type="submit" disabled={submitting} className="btn-primary flex-1 flex items-center justify-center gap-2">
                  {submitting ? <><Loader2 className="w-4 h-4 animate-spin" />Saving…</> : 'Record'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Payments table */}
      <div className="card overflow-hidden">
        <div className="p-5 border-b border-base-700">
          <h2 className="font-display font-semibold text-base-50">Transaction History</h2>
        </div>
        {loading ? (
          <div className="p-8 text-center text-base-500">
            <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2" />
            Loading payments…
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
                {payments.map((p) => (
                  <tr key={p.id} className="hover:bg-base-700/30 transition-colors">
                    <td className="px-5 py-4 text-base-400 text-sm">#{p.id}</td>
                    <td className="px-5 py-4 text-base-300 text-sm">#{p.petId}</td>
                    <td className="px-5 py-4 text-base-50 font-semibold text-sm">${Number(p.amount).toFixed(2)}</td>
                    <td className="px-5 py-4">
                      <span className={`badge-${p.status}`}>{p.status}</span>
                    </td>
                    <td className="px-5 py-4 text-base-400 text-sm font-mono">{p.transactionId || '—'}</td>
                    <td className="px-5 py-4 text-base-500 text-sm">{formatDisplayDate(p.date)}</td>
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
