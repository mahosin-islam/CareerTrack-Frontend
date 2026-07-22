import { Link } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import apiClient from '../services/api-client';

export interface Application {
  _id: string;
  companyName: string;
  jobTitle: string;
  source: string;
  status: 'Saved' | 'Applied' | 'Assessment' | 'Interview' | 'Rejected' | 'Offer';
  applicationDate: string;
}

// 📡 API Fetcher Function
const fetchDashboardApplications = async (): Promise<Application[]> => {
  const response = await apiClient.get<Application[]>('/applications?sort=newest');
  return response.data;
};

export default function DashboardPage() {
  // 🚀 TanStack Query Integration
  const {
    data: applications = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['applications', 'dashboard'],
    queryFn: fetchDashboardApplications,
    staleTime: 0, // 👈 ক্যাশ স্টেল রাখবে না, যাতে নতুন ডাটা সঙ্গে সঙ্গে রিফ্লেক্ট হয়
    refetchOnMount: 'always', // 👈 ড্যাশবোর্ডে ঢুকলেই ফ্রেশ ডাটা ফেচ করবে
    refetchOnWindowFocus: true, // 👈 ট্যাব সুইচ করলে অটো আপডেট হবে
  });

  // 📊 Real-Time Dynamic Calculations
  const totalApplications = applications.length;
  const totalSaved = applications.filter((app) => app.status === 'Saved').length;
  const totalApplied = applications.filter((app) => app.status === 'Applied').length;
  const totalAssessment = applications.filter((app) => app.status === 'Assessment').length;
  const totalInterviews = applications.filter((app) => app.status === 'Interview').length;
  const totalOffers = applications.filter((app) => app.status === 'Offer').length;
  const totalRejections = applications.filter((app) => app.status === 'Rejected').length;

  // সোর্স অনুযায়ী ব্রেকডাউন (LinkedIn, Bdjobs, etc.)
  const sourceCounts = applications.reduce((acc, app) => {
    acc[app.source] = (acc[app.source] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const recentApplications = applications.slice(0, 5); // সর্বশেষ ৫টি অ্যাপ্লিকেশান

  // 1. Initial Loading State
  if (isLoading) {
    return (
      <div className="p-8 text-center text-gray-500 font-medium animate-pulse">
        Loading dashboard metrics...
      </div>
    );
  }

  // 2. Error State Handling
  if (isError) {
    return (
      <div className="p-8 text-center text-red-500 font-medium">
        Failed to load dashboard data. Please try again later.
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* 1. Header & Welcome Area */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-r from-indigo-600 to-violet-600 p-6 rounded-2xl text-white shadow-md">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Welcome Back! 👋</h1>
          <p className="text-indigo-100 text-sm mt-1">
            Here is what's happening with your job search today.
          </p>
        </div>
        <Link
          to="/dashboard/add-application"
          className="px-5 py-2.5 bg-white text-indigo-600 font-semibold text-sm rounded-xl hover:bg-indigo-50 transition shadow-sm flex items-center gap-2"
        >
          <span>➕</span> Add New Job
        </Link>
      </div>

      {/* 2. All Requirement Metrics Cards (7 Status Stats + Total) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {/* Total Applications */}
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Total Applications</p>
            <h3 className="text-2xl font-extrabold text-gray-900 mt-1">{totalApplications}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gray-100 text-gray-600 flex items-center justify-center text-lg">
            📁
          </div>
        </div>

        {/* Saved Jobs */}
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Saved Jobs</p>
            <h3 className="text-2xl font-extrabold text-gray-700 mt-1">{totalSaved}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center text-lg">
            🔖
          </div>
        </div>

        {/* Applied Jobs */}
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Applied</p>
            <h3 className="text-2xl font-extrabold text-blue-600 mt-1">{totalApplied}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-lg">
            🚀
          </div>
        </div>

        {/* Assessments */}
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Assessments</p>
            <h3 className="text-2xl font-extrabold text-purple-600 mt-1">{totalAssessment}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-lg">
            📝
          </div>
        </div>

        {/* Interviews */}
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Interviews</p>
            <h3 className="text-2xl font-extrabold text-amber-500 mt-1">{totalInterviews}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center text-lg">
            🎙️
          </div>
        </div>

        {/* Offers Received */}
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Offers</p>
            <h3 className="text-2xl font-extrabold text-emerald-600 mt-1">{totalOffers}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-lg">
            🎉
          </div>
        </div>

        {/* Rejections */}
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Rejections</p>
            <h3 className="text-2xl font-extrabold text-red-500 mt-1">{totalRejections}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center text-lg">
            ❌
          </div>
        </div>
      </div>

      {/* 3. Middle Section: Recent Activity & Sources Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Recent 5 Applications (2 Columns) */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-4">
          <div className="flex justify-between items-center border-b border-gray-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Recently Added Applications</h2>
              <p className="text-xs text-gray-500">Your latest job submissions</p>
            </div>
            <Link
              to="/dashboard/applications"
              className="text-xs font-semibold text-indigo-600 hover:underline"
            >
              View All →
            </Link>
          </div>

          {recentApplications.length === 0 ? (
            <div className="py-8 text-center text-gray-400 text-sm">
              No applications submitted yet. Start tracking today!
            </div>
          ) : (
            <div className="space-y-3">
              {recentApplications.map((app) => (
                <div
                  key={app._id}
                  className="flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100/80 rounded-xl transition border border-gray-100"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center uppercase text-sm">
                      {app.companyName ? app.companyName.substring(0, 2) : 'JOB'}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900">{app.companyName}</h4>
                      <p className="text-xs text-gray-500">{app.jobTitle}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="hidden sm:inline-block text-xs bg-white px-2.5 py-1 rounded-md text-gray-600 border border-gray-200">
                      {app.source}
                    </span>
                    <span className="text-xs text-gray-400">
                      {app.applicationDate ? new Date(app.applicationDate).toLocaleDateString() : 'N/A'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Source Distribution (1 Column) */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-4">
          <div className="border-b border-gray-100 pb-4">
            <h2 className="text-lg font-bold text-gray-900">Applications Source</h2>
            <p className="text-xs text-gray-500">Where you apply the most</p>
          </div>

          {Object.keys(sourceCounts).length === 0 ? (
            <div className="py-8 text-center text-gray-400 text-sm">
              No source data available
            </div>
          ) : (
            <div className="space-y-3">
              {Object.entries(sourceCounts).map(([sourceName, count]) => {
                const percentage = Math.round((count / totalApplications) * 100);
                return (
                  <div key={sourceName} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold text-gray-700">
                      <span>{sourceName}</span>
                      <span>
                        {count} ({percentage}%)
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-500 rounded-full"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}