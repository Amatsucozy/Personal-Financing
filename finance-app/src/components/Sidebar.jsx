import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Receipt, Settings, PieChart, Wallet, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Sidebar = () => {
    const links = [
        { label: 'Dashboard', icon: LayoutDashboard, path: '/' },
        { label: 'Transactions', icon: Receipt, path: '/transactions' },
        { label: 'Analytics', icon: PieChart, path: '/analytics' },
        { label: 'Budget', icon: Wallet, path: '/budget' },
        { label: 'Settings', icon: Settings, path: '/settings' },
    ];

    const { logout } = useAuth();
    const navigate = useNavigate();

    async function handleLogout() {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    }

    return (
        <aside className="w-64 bg-surface border-r border-surface-border h-screen flex flex-col fixed left-0 top-0 overflow-y-auto">
            <div className="p-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-xl">$</span>
                </div>
                <h1 className="text-xl font-bold text-primary">FinTrack</h1>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-2">
                {links.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 group ${isActive
                                ? 'bg-primary text-white shadow-lg shadow-primary/20'
                                : 'text-text-secondary hover:bg-surface-secondary hover:text-primary'
                            }`
                        }
                    >
                        <link.icon size={20} className="stroke-[1.5]" />
                        <span className="font-medium">{link.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-surface-border space-y-4">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-2 w-full text-text-secondary hover:text-danger transition-colors text-sm font-medium"
                >
                    <LogOut size={18} /> Logout
                </button>
                <div className="bg-gradient-card rounded-xl p-4 text-white">
                    <p className="text-sm text-slate-300 mb-1">Total Balance</p>
                    <p className="text-xl font-bold">$12,450.75</p>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
