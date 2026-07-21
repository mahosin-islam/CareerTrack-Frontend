import React from 'react';
import type { ApplicationStatus } from '../../types';

interface BadgeProps {
  status: ApplicationStatus;
}

export const Badge: React.FC<BadgeProps> = ({ status }) => {
  const statusStyles: Record<ApplicationStatus, string> = {
    Applied: 'bg-blue-100 text-blue-800 border-blue-200',
    Screening: 'bg-purple-100 text-purple-800 border-purple-200',
    Interview: 'bg-amber-100 text-amber-800 border-amber-200',
    Offer: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    Rejected: 'bg-red-100 text-red-800 border-red-200',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
        statusStyles[status] || 'bg-gray-100 text-gray-800 border-gray-200'
      }`}
    >
      {status}
    </span>
  );
};