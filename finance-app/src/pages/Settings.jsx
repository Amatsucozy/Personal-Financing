import React from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { User, Bell, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const SettingsPage = () => {
    const { currentUser } = useAuth();
    const { theme, setTheme } = useTheme();

    return (
        <DashboardLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-text-primary mb-1">Settings</h1>
                <p className="text-text-secondary">Manage your account preferences.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Sidebar Settings Nav */}
                <div className="lg:col-span-1 space-y-2">
                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-surface text-primary border-l-4 border-primary shadow-sm">
                        <User size={20} /> <span className="font-medium">Profile</span>
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-text-secondary hover:bg-surface hover:text-text-primary transition-colors">
                        <Bell size={20} /> <span className="font-medium">Notifications</span>
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-text-secondary hover:bg-surface hover:text-text-primary transition-colors">
                        <Shield size={20} /> <span className="font-medium">Security</span>
                    </button>
                </div>

                {/* Form Content */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="card">
                        <h3 className="text-lg font-bold text-text-primary mb-6 border-b border-surface-border pb-4">Personal Information</h3>

                        <div className="flex items-center gap-6 mb-8">
                            <div className="w-20 h-20 bg-surface-secondary rounded-full flex items-center justify-center text-3xl font-bold text-text-muted">
                                {currentUser?.email?.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <button className="btn btn-primary py-1 px-3 text-sm mb-2">Change Avatar</button>
                                <p className="text-xs text-text-secondary">JPG, GIF or PNG. 1MB Max.</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-text-secondary mb-2">Email Address</label>
                                <input type="email" defaultValue={currentUser?.email} disabled className="input bg-surface-secondary opacity-70" />
                            </div>
                        </div>

                        <div className="mt-8 flex justify-end">
                            <button className="btn btn-primary">Save Changes</button>
                        </div>
                    </div>

                    <div className="card">
                        <h3 className="text-lg font-bold text-text-primary mb-6 border-b border-surface-border pb-4">Preferences</h3>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between opacity-50 pointer-events-none">
                                <div>
                                    <p className="font-medium text-text-primary">Currency</p>
                                    <p className="text-xs text-text-secondary">Fixed to VND (₫)</p>
                                </div>
                                <select className="input w-32 py-1" disabled value="VND">
                                    <option value="VND">VND (₫)</option>
                                </select>
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-text-primary">Theme</p>
                                    <p className="text-xs text-text-secondary">Choose your preferred appearance</p>
                                </div>
                                <select
                                    className="input w-32 py-1"
                                    value={theme}
                                    onChange={(e) => setTheme(e.target.value)}
                                >
                                    <option value="light">Light</option>
                                    <option value="dark">Dark</option>
                                    <option value="system">System</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default SettingsPage;
