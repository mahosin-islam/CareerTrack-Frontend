import React from 'react';
import { Link } from 'react-router';

import { Button } from '../components/ui/button';
import { useAuth } from '../hooks/use-auth';

export const LandingPage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
  

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 py-16 sm:py-24 max-w-5xl mx-auto">
        <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700 mb-6">
          Simple & Smart Job Application Tracker 🚀
        </span>
        
        <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
          Keep Track of Your Job Applications in <span className="text-indigo-600">One Place</span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl">
          Say hell Mahosin goodbye to messy spreadsheets. Organize your job search, track interview statuses, and get actionable stats with CareerTrack Lite.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
          {user ? (
            <Link to="/dashboard">
              <Button size="lg" className="w-full sm:w-auto">
                Go to Dashboard
              </Button>
            </Link>
          ) : (
            <>
              <Link to="/register">
                <Button size="lg" className="w-full sm:w-auto">
                  Get Started for Free
                </Button>
              </Link>
              <Link to="/dashboard/applications">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Browse Public Jobs
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Features Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left w-full">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center font-bold text-lg mb-4">
              📋
            </div>
            <h3 className="text-lg font-bold text-gray-900">Application Tracking</h3>
            <p className="mt-2 text-sm text-gray-600">
              Easily add, edit, and organize company names, salary ranges, applied dates, and job sources.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center font-bold text-lg mb-4">
              📊
            </div>
            <h3 className="text-lg font-bold text-gray-900">Real-time Analytics</h3>
            <p className="mt-2 text-sm text-gray-600">
              Visualize your progress with dynamic status badges—from Applied and Screening to Offers.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center font-bold text-lg mb-4">
              🔒
            </div>
            <h3 className="text-lg font-bold text-gray-900">JWT Authenticated</h3>
            <p className="mt-2 text-sm text-gray-600">
              Your personal dashboard is securely isolated. Manage your career progress with confidence.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};