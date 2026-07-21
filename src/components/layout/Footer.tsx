import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-500">
        <p>© {new Date().getFullYear()} CareerTrack Lite. All Rights Reserved.</p>
        <p className="mt-1 text-xs text-gray-400">
          Built with <span className="text-red-500">❤</span> by Mahosin Islam (Siam)
        </p>
      </div>
    </footer>
  );
};