import type { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  color?: 'ember' | 'green' | 'blue' | 'amber';
}

const colorMap = {
  ember: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  green: 'bg-teal-50 text-teal-600 border-teal-100',
  blue: 'bg-indigo-50 text-indigo-600 border-indigo-100',
  amber: 'bg-amber-50 text-amber-600 border-amber-100',
};

export default function StatsCard({ label, value, icon: Icon, trend, color = 'ember' }: StatsCardProps) {
  return (
    <div className="card p-6 hover:-translate-y-0.5 transition-all duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${colorMap[color]}`}>
          <Icon className="w-5 h-5" />
        </div>
        {trend && <span className="text-teal-600 text-xs font-medium bg-teal-50 px-2 py-1 rounded-full">{trend}</span>}
      </div>
      <p className="font-display text-3xl font-bold text-base-50 mb-1">{value}</p>
      <p className="text-base-400 text-sm">{label}</p>
    </div>
  );
}
