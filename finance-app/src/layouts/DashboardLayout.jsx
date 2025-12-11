import React from 'react';
import Sidebar from '../components/Sidebar';
import { Bell, Search, UserCircle } from 'lucide-react';

const DashboardLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-surface-secondary flex">
            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <div className="flex-1 ml-64 flex flex-col min-h-screen">
                {/* Header */}
                <header className="h-16 bg-surface/80 backdrop-blur-md border-b border-surface-border sticky top-0 z-10 px-8 flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-text-primary">Overview</h2>

                    <div className="flex items-center gap-6">
                        <div className="relative hidden md:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                            <input
                                type="text"
                                placeholder="Search transactions..."
                                className="pl-10 pr-4 py-2 rounded-full border border-surface-border bg-surface text-sm focus:ring-2 focus:ring-primary/20 outline-none w-64 transition-all"
                            />
                        </div>

                        <div className="flex items-center gap-4">
                            <button className="relative p-2 text-text-secondary hover:bg-surface-secondary rounded-full transition-colors">
                                <Bell size={20} />
                                <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full border-2 border-surface"></span>
                            </button>
                            <div className="flex items-center gap-3 pl-4 border-l border-surface-border">
                                <div className="text-right hidden sm:block">
                                    <p className="text-sm font-medium text-text-primary">Huy Truong</p>
                                    <p className="text-xs text-text-muted">Pro Plan</p>
                                </div>
                                <UserCircle size={32} className="text-text-muted" />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-8 overflow-y-auto">
                    <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
