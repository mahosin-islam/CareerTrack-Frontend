import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-auto py-4 text-center text-xs text-gray-500 border-t border-gray-200">
  <p>© {new Date().getFullYear()} Job Tracker Application</p>
  <p className="mt-1 font-medium text-gray-700">
    Developed by <span className="text-indigo-600 font-semibold">Mahosin Islam</span> | Student ID: <span className="text-indigo-600 font-semibold">WEB12-1633</span>
  </p>
</footer>
  );
};