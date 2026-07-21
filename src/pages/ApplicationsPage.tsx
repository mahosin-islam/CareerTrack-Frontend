import React, { useState, useEffect, useCallback } from 'react';
import apiClient from '../services/api-client';
import { Link } from 'react-router';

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

export const ApplicationsPage: React.FC = () => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  // 🔍 Filters
  const [search, setSearch] = useState<string>('');
  const [status, setStatus] = useState<string>('');
  const [source, setSource] = useState<string>('');
  const [sort, setSort] = useState<string>('newest');

  // ⚙️ Dropdown & Modal States
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [editingApp, setEditingApp] = useState<Application | null>(null); 
  const [isUpdating, setIsUpdating] = useState<boolean>(false);

  // 📡 API Call
  const fetchApplications = useCallback(async () => {
    setIsLoading(true);
    setError('');

    try {
      const params: Record<string, string> = {};
      if (search) params.search = search;
      if (status) params.status = status;
      if (source) params.source = source;
      if (sort) params.sort = sort;

      const response = await apiClient.get<Application[]>('/applications', { params });
      setApplications(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load applications.');
    } finally {
      setIsLoading(false);
    }
  }, [search, status, source, sort]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchApplications();
    }, 300);
    return () => clearTimeout(timer);
  }, [fetchApplications]);

  // 🗑️ Delete Handler
  const handleDelete = async (id: string) => {
    setActiveMenuId(null);
    if (!window.confirm('Are you sure you want to delete this application?')) return;

    try {
      await apiClient.delete(`/applications/${id}`);
      setApplications((prev) => prev.filter((app) => app._id !== id));
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to delete application.');
    }
  };

  // ✏️ Update Handler (Form Submission inside Modal)
  const handleUpdateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingApp) return;

    setIsUpdating(true);
    try {
      // PATCH /applications/:id
      const response = await apiClient.patch<Application>(
        `/applications/${editingApp._id}`,
        editingApp
      );

      // UI আপডেট করা
      setApplications((prev) =>
        prev.map((app) => (app._id === editingApp._id ? response.data : app))
      );

      setEditingApp(null); 
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to update application');
    } finally {
      setIsUpdating(false);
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

      {/* 3. Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-visible">
        {isLoading ? (
          <div className="p-12 text-center text-gray-500 font-medium">Loading applications...</div>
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
                        <a href={app.jobUrl} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline">
                          {app.jobTitle} ↗
                        </a>
                      ) : (
                        app.jobTitle
                      )}
                    </td>
                    <td className="py-4 px-4 text-gray-600">
                      <span className="bg-slate-100 text-gray-700 px-2 py-0.5 rounded text-xs">{app.source}</span>
                    </td>
                    <td className="py-4 px-4">{getStatusBadge(app.status)}</td>
                    <td className="py-4 px-4 text-gray-500">
                      {new Date(app.applicationDate).toLocaleDateString()}
                    </td>

                    {/* ⚙️ 3-Dots Action Column */}
                    <td className="py-4 px-4 text-right relative">
                      <button
                        onClick={() => setActiveMenuId(activeMenuId === app._id ? null : app._id)}
                        className="p-1.5 text-gray-500 hover:text-gray-800 rounded-lg hover:bg-gray-100"
                      >
                        ⋮
                      </button>

                      {activeMenuId === app._id && (
                        <div className="absolute right-4 mt-1 w-40 bg-white border border-gray-200 rounded-xl shadow-lg z-50 py-1.5 text-left">
                          {/* Edit Button -> Opens Modal */}
                          <button
                            onClick={() => {
                              setEditingApp(app);
                              setActiveMenuId(null);
                            }}
                            className="w-full px-3 py-2 text-xs text-gray-700 hover:bg-indigo-50 font-medium flex items-center gap-2"
                          >
                            ✏️ Edit Details
                          </button>

                          <div className="my-1 border-t border-gray-100"></div>

                          {/* Delete Button */}
                          <button
                            onClick={() => handleDelete(app._id)}
                            className="w-full px-3 py-2 text-xs text-red-600 hover:bg-red-50 font-medium flex items-center gap-2"
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 🪟 EDIT MODAL POPUP */}
      {/* ------------------------------------------------------------- */}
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

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Job URL</label>
                <input
                  type="url"
                  value={editingApp.jobUrl || ''}
                  onChange={(e) => setEditingApp({ ...editingApp, jobUrl: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                />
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
                  className="px-4 py-2 border border-gray-300 rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-medium hover:bg-indigo-700 disabled:opacity-50"
                >
                  {isUpdating ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};