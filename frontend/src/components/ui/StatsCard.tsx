import React from 'react';
import { clsx } from 'clsx';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  change?: string;
  isPositive?: boolean;
  subtext?: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon, change, isPositive, subtext }) => {
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm flex items-start justify-between">
      <div>
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{title}</p>
        <h4 className="text-2xl font-bold text-slate-800 mt-2">{value}</h4>
        {(change || subtext) && (
          <div className="flex items-center gap-1.5 mt-2">
            {change && (
              <span className={clsx('text-xs font-semibold', isPositive ? 'text-emerald-600' : 'text-red-600')}>
                {isPositive ? '?' : '?'} {change}
              </span>
            )}
            {subtext && <span className="text-xs text-slate-400">{subtext}</span>}
          </div>
        )}
      </div>
      <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">{icon}</div>
    </div>
  );
};
