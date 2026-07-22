import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '../services/api-client';

export interface Application {
  _id: string;
  companyName: string;
  jobTitle: string;
  jobUrl?: string;
  source: 'LinkedIn' | 'Bdjobs' | 'Indeed' | 'Wellfound' | 'Facebook' | 'Referral' | 'Other';
  status: 'Saved' | 'Applied' | 'Assessment' | 'Interview' | 'Rejected' | 'Offer';
  applicationDate: string;
  notes?: string;
}

interface FetchParams {
  search?: string;
  status?: string;
  source?: string;
  sort?: string;
}

// 📡 API Callers
const fetchApplications = async (filters: FetchParams): Promise<Application[]> => {
  const params: Record<string, string> = {};
  if (filters.search) params.search = filters.search;
  if (filters.status) params.status = filters.status;
  if (filters.source) params.source = filters.source;
  if (filters.sort) params.sort = filters.sort;

  const response = await apiClient.get<Application[]>('/applications', { params });
  return response.data;
};

const deleteApplication = async (id: string) => {
  await apiClient.delete(`/applications/${id}`);
};

const updateApplication = async (editingApp: Application) => {
  const response = await apiClient.patch<Application>(
    `/applications/${editingApp._id}`,
    editingApp
  );
  return response.data;
};

export const ApplicationsPage: React.FC = () => {
  const queryClient = useQueryClient();

  // 🔍 Filters
  const [search, setSearch] = useState<string>('');
  const [debouncedSearch, setDebouncedSearch] = useState<string>('');
  const [status, setStatus] = useState<string>('');
  const [source, setSource] = useState<string>('');
  const [sort, setSort] = useState<string>('newest');

  // ⚙️ Modal States
  const [editingApp, setEditingApp] = useState<Application | null>(null);
  const [viewingApp, setViewingApp] = useState<Application | null>(null); // 👁️ View Modal State

  // ⏱️ Debounce Search Query (500ms delay)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  // 🚀 1. Fetching Applications with Auto-Refetch configuration
  const {
    data: applications = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['applications', { search: debouncedSearch, status, source, sort }],
    queryFn: () => fetchApplications({ search: debouncedSearch, status, source, sort }),
    staleTime: 0,
    refetchOnMount: 'always',
    refetchOnWindowFocus: true,
  });

  // 🗑️ 2. Delete Mutation
  const deleteMutation = useMutation({
    mutationFn: deleteApplication,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
    },
    onError: (err: any) => {
      alert(err.response?.data?.message || 'Failed to delete application.');
    },
  });

  // ✏️ 3. Update Mutation
  const updateMutation = useMutation({
    mutationFn: updateApplication,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
      setEditingApp(null);
    },
    onError: (err: any) => {
      alert(err.response?.data?.message || 'Failed to update application.');
    },
  });

  // Handlers
  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleUpdateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingApp) {
      updateMutation.mutate(editingApp);
    }
  };

  const getStatusBadge = (status: Application['status']) => {
    const styles: Record<string, string> = {
      Saved: 'bg-gray-100 text-gray-700 border-gray-300',
      Applied: 'bg-blue-50 text-blue-700 border-blue-200',
      Assessment: 'bg-purple-50 text-purple-700 border-purple-200',
      Interview: 'bg-amber-50 text-amber-700 border-amber-200',
      Offer: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      Rejected: 'bg-red-50 text-red-700 border-red-200',
    };

    return (
      <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${styles[status] || styles.Saved}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-6 relative">
      {/* 1. Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Job Applications</h1>
          <p className="text-sm text-gray-500">Manage and track all your job applications in one place.</p>
        </div>
        <Link
          to="/dashboard/add-application"
          className="px-4 py-2 bg-indigo-600 text-white font-medium text-sm rounded-lg hover:bg-indigo-700 transition flex items-center gap-2 shadow-sm"
        >
          <span>➕</span> Add Application
        </Link>
      </div>

      {/* 2. Search & Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <input
          type="text"
          placeholder="Search company or title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
        >
          <option value="">All Statuses</option>
          <option value="Saved">Saved</option>
          <option value="Applied">Applied</option>
          <option value="Assessment">Assessment</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
        <select
          value={source}
          onChange={(e) => setSource(e.target.value)}
          className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
        >
          <option value="">All Sources</option>
          <option value="LinkedIn">LinkedIn</option>
          <option value="Bdjobs">Bdjobs</option>
          <option value="Indeed">Indeed</option>
          <option value="Wellfound">Wellfound</option>
          <option value="Facebook">Facebook</option>
          <option value="Referral">Referral</option>
          <option value="Other">Other</option>
        </select>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      {/* 3. Table Area */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-12 text-center text-gray-500 font-medium animate-pulse">
            Loading applications...
          </div>
        ) : isError ? (
          <div className="p-12 text-center text-red-500 font-medium">
            {(error as any)?.response?.data?.message || 'Failed to load applications.'}
          </div>
        ) : applications.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <p className="text-gray-500 text-base">No applications found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto min-h-[300px]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase">
                  <th className="py-3.5 px-4">Company</th>
                  <th className="py-3.5 px-4">Job Title</th>
                  <th className="py-3.5 px-4">Source</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Applied Date</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-sm">
                {applications.map((app) => (
                  <tr key={app._id} className="hover:bg-slate-50 transition">
                    <td className="py-4 px-4 font-semibold text-gray-900">{app.companyName}</td>
                    <td className="py-4 px-4 font-medium text-gray-800">
                      {app.jobUrl ? (
                        <a
                          href={app.jobUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-indigo-600 hover:underline inline-flex items-center gap-1"
                        >
                          {app.jobTitle} ↗
                        </a>
                      ) : (
                        app.jobTitle
                      )}
                    </td>
                    <td className="py-4 px-4 text-gray-600">
                      <span className="bg-slate-100 text-gray-700 px-2 py-0.5 rounded text-xs">
                        {app.source}
                      </span>
                    </td>
                    <td className="py-4 px-4">{getStatusBadge(app.status)}</td>
                    <td className="py-4 px-4 text-gray-500">
                      {app.applicationDate ? new Date(app.applicationDate).toLocaleDateString() : 'N/A'}
                    </td>

                    {/* Action Buttons */}
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {/* 👁️ View Button */}
                        <button
                          onClick={() => setViewingApp(app)}
                          className="px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition"
                        >
                          View
                        </button>

                        <button
                          onClick={() => setEditingApp(app)}
                          className="px-2.5 py-1 text-xs font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-md transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(app._id)}
                          disabled={deleteMutation.isPending}
                          className="px-2.5 py-1 text-xs font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-md transition disabled:opacity-50"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 👁️ VIEW DETAILS MODAL POPUP */}
      {viewingApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-lg rounded-xl shadow-xl border border-gray-200 overflow-hidden animate-in fade-in duration-200">
            {/* Header */}
            <div className="flex justify-between items-center p-5 border-b border-gray-100 bg-slate-50">
              <div>
                <h3 className="text-lg font-bold text-gray-900">{viewingApp.companyName}</h3>
                <p className="text-xs text-gray-500">{viewingApp.jobTitle}</p>
              </div>
              <button
                onClick={() => setViewingApp(null)}
                className="text-gray-400 hover:text-gray-600 text-lg font-bold p-1 rounded-lg transition"
              >
                ✕
              </button>
            </div>

            {/* Details Content */}
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs font-medium text-gray-500 uppercase tracking-wider">Status</span>
                  <div className="mt-1">{getStatusBadge(viewingApp.status)}</div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-gray-500 uppercase tracking-wider">Source</span>
                  <span className="mt-1 inline-block text-sm font-semibold text-gray-800">
                    {viewingApp.source}
                  </span>
                </div>

                <div>
                  <span className="block text-xs font-medium text-gray-500 uppercase tracking-wider">Application Date</span>
                  <p className="mt-1 text-sm font-medium text-gray-800">
                    {viewingApp.applicationDate ? new Date(viewingApp.applicationDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    }) : 'N/A'}
                  </p>
                </div>

                <div>
                  <span className="block text-xs font-medium text-gray-500 uppercase tracking-wider">Job Link</span>
                  {viewingApp.jobUrl ? (
                    <a
                      href={viewingApp.jobUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 text-sm text-indigo-600 hover:underline font-medium inline-flex items-center gap-1"
                    >
                      Visit Job Post ↗
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-gray-400">No link provided</p>
                  )}
                </div>
              </div>

              <hr className="border-gray-100" />

              <div>
                <span className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Notes</span>
                <div className="p-3 bg-slate-50 border border-gray-200 rounded-lg min-h-[80px]">
                  {viewingApp.notes ? (
                    <p className="text-sm text-gray-700 whitespace-pre-wrap">{viewingApp.notes}</p>
                  ) : (
                    <p className="text-xs text-gray-400 italic">No notes added for this application.</p>
                  )}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-between items-center px-6 py-4 bg-slate-50 border-t border-gray-100">
              <button
                type="button"
                onClick={() => {
                  setEditingApp(viewingApp);
                  setViewingApp(null);
                }}
                className="px-4 py-2 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 rounded-lg text-xs font-semibold transition"
              >
                Edit Application
              </button>
              <button
                type="button"
                onClick={() => setViewingApp(null)}
                className="px-4 py-2 bg-gray-900 text-white hover:bg-gray-800 rounded-lg text-xs font-medium transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 🪟 EDIT MODAL POPUP */}
      {editingApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-lg rounded-xl shadow-xl border border-gray-200 overflow-hidden">
            <div className="flex justify-between items-center p-5 border-b border-gray-100">
              <h3 className="text-lg font-bold text-gray-900">Edit Application</h3>
              <button
                onClick={() => setEditingApp(null)}
                className="text-gray-400 hover:text-gray-600 text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleUpdateSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Company Name</label>
                <input
                  type="text"
                  required
                  value={editingApp.companyName}
                  onChange={(e) => setEditingApp({ ...editingApp, companyName: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Job Title</label>
                <input
                  type="text"
                  required
                  value={editingApp.jobTitle}
                  onChange={(e) => setEditingApp({ ...editingApp, jobTitle: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Source</label>
                  <select
                    value={editingApp.source}
                    onChange={(e) => setEditingApp({ ...editingApp, source: e.target.value as any })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="LinkedIn">LinkedIn</option>
                    <option value="Bdjobs">Bdjobs</option>
                    <option value="Indeed">Indeed</option>
                    <option value="Wellfound">Wellfound</option>
                    <option value="Facebook">Facebook</option>
                    <option value="Referral">Referral</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Status</label>
                  <select
                    value={editingApp.status}
                    onChange={(e) => setEditingApp({ ...editingApp, status: e.target.value as any })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Saved">Saved</option>
                    <option value="Applied">Applied</option>
                    <option value="Assessment">Assessment</option>
                    <option value="Interview">Interview</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Application Date</label>
                  <input
                    type="date"
                    value={editingApp.applicationDate ? editingApp.applicationDate.slice(0, 10) : ''}
                    onChange={(e) => setEditingApp({ ...editingApp, applicationDate: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Job URL</label>
                  <input
                    type="url"
                    value={editingApp.jobUrl || ''}
                    onChange={(e) => setEditingApp({ ...editingApp, jobUrl: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Notes</label>
                <textarea
                  rows={2}
                  value={editingApp.notes || ''}
                  onChange={(e) => setEditingApp({ ...editingApp, notes: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setEditingApp(null)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={updateMutation.isPending}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-medium hover:bg-indigo-700 transition disabled:opacity-50"
                >
                  {updateMutation.isPending ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};