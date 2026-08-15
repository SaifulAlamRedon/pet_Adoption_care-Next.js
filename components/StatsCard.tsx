import type { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  color?: 'ember' | 'green' | 'blue' | 'amber';
}

const colorMap = {
  ember: 'bg-ember/10 text-ember border-ember/20',
  green: 'bg-green-900/20 text-green-400 border-green-900/30',
  blue: 'bg-blue-900/20 text-blue-400 border-blue-900/30',
  amber: 'bg-amber-900/20 text-amber-400 border-amber-900/30',
};

export default function StatsCard({ label, value, icon: Icon, trend, color = 'ember' }: StatsCardProps) {
  return (
    <div className="card p-6 hover:border-base-600 transition-all duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${colorMap[color]}`}>
          <Icon className="w-5 h-5" />
        </div>
        {trend && <span className="text-green-400 text-xs font-medium bg-green-900/20 px-2 py-1 rounded-full">{trend}</span>}
      </div>
      <p className="font-display text-3xl font-bold text-base-50 mb-1">{value}</p>
      <p className="text-base-400 text-sm">{label}</p>
    </div>
  );
}
