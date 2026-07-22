import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router';
import { useAuth } from '../../hooks/use-auth';
import { Button } from '../ui/button';
import apiClient from '../../services/api-client'; // 👈 আপনার API Client ইম্পোর্ট করুন

export const DashboardLayout: React.FC = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // 🟢 Server Health Status state
    const [isServerOnline, setIsServerOnline] = useState<boolean>(false);
    const [isCheckingStatus, setIsCheckingStatus] = useState<boolean>(true);

    useEffect(() => {
        // 📡 ব্যাকএন্ডের Health Check API হিট করা
        apiClient.get('/health')
            .then((res) => {
                if (res.data?.status === 'ok') {
                    setIsServerOnline(true);
                }
            })
            .catch(() => setIsServerOnline(false))
            .finally(() => setIsCheckingStatus(false));
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const linkClass = ({ isActive }: { isActive: boolean }) =>
        `flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${isActive
            ? 'bg-indigo-50 text-indigo-600 font-semibold'
            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
        }`;

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* 📱 Mobile Backdrop */}
            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}

            {/* 🟢 Sidebar */}
            <aside
                className={`w-64 bg-white border-r border-gray-200 flex flex-col justify-between fixed md:sticky top-0 h-screen z-50 transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
                    }`}
            >
                <div>
                    {/* Sidebar Header / Logo */}
                    <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                        <NavLink
                            to="/"
                            className="text-xl font-bold text-indigo-600 tracking-tight"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            CareerTrack<span className="text-gray-900">Lite</span>
                        </NavLink>

                        {/* Mobile Close Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="md:hidden text-gray-500 hover:text-gray-700 p-1"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Sidebar Navigation Links */}
                    <nav className="p-4 space-y-1">
                        <NavLink
                            to="/dashboard"
                            end
                            className={linkClass}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            📊 Overview
                        </NavLink>
                        <NavLink
                            to="/dashboard/applications"
                            className={linkClass}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            📋 Applications
                        </NavLink>
                        <NavLink
                            to="/dashboard/add-application"
                            className={linkClass}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            ➕ Add Application
                        </NavLink>
                    </nav>
                </div>

                {/* Sidebar Footer / User Profile & System Status */}
                <div className="p-4 border-t border-gray-200 flex flex-col gap-3">
                    {/* 🚦 System Health Status Badge */}
                    <div className="px-2 py-1.5 rounded-md bg-slate-50 border border-slate-200 flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-500">System Status</span>
                        {isCheckingStatus ? (
                            <span className="text-[10px] text-gray-400 animate-pulse">Checking...</span>
                        ) : (
                            <div className="flex items-center gap-1.5">
                                <span className={`w-2 h-2 rounded-full ${isServerOnline ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`}></span>
                                <span className={`text-xs font-semibold ${isServerOnline ? 'text-emerald-600' : 'text-red-600'}`}>
                                    {isServerOnline ? 'Online' : 'Offline'}
                                </span>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-3 px-2">
                        <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">
                            {user?.name?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <div className="truncate">
                            <p className="text-sm font-semibold text-gray-800 truncate">{user?.name}</p>
                            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                        </div>
                    </div>

                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handleLogout}
                        className="w-full text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                    >
                        Sign Out
                    </Button>
                </div>
            </aside>

            {/* 🔵 Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Mobile Navbar Header */}
                <header className="md:hidden bg-white border-b border-gray-200 p-4 flex justify-between items-center sticky top-0 z-30">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="p-2 rounded-md text-gray-600 hover:bg-gray-100 focus:outline-none"
                            aria-label="Open Sidebar"
                        >
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                        <span className="font-bold text-indigo-600">CareerTrackLite</span>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">
                        {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};