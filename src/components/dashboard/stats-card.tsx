import React from 'react';

interface StatsCardProps {
  title: string;
  count: number;
  icon?: React.ReactNode;
  color?: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  count,
  icon,
  color = 'border-indigo-500',
}) => {
  return (
    <div className={`bg-white p-5 rounded-xl border-l-4 shadow-sm border ${color} hover:shadow-md transition-shadow`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{count}</p>
        </div>
        {icon && <div className="p-2.5 bg-gray-50 rounded-lg text-gray-600">{icon}</div>}
      </div>
    </div>
  );
};