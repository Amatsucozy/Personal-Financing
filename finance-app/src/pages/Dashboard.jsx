import React, { useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import DashboardStats from '../components/DashboardStats';
import FinancialChart from '../components/FinancialChart';
import RecentTransactions from '../components/RecentTransactions';
import AddTransactionModal from '../components/AddTransactionModal';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Plus } from 'lucide-react';

const Dashboard = () => {
    const { currentUser } = useAuth();
    const { stats, chartData, transactions, addTransaction, loading } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

    return (
        <DashboardLayout>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-text-primary mb-2">Welcome back, {currentUser?.email?.split('@')[0]}! 👋</h1>
                    <p className="text-text-secondary">Here's what's happening with your finances today.</p>
                </div>
                <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
                    <Plus size={20} /> Add Transaction
                </button>
            </div>

            <DashboardStats stats={stats} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <FinancialChart data={chartData} />
                </div>
                <div className="lg:col-span-1">
                    <RecentTransactions transactions={transactions.slice(0, 5)} />
                </div>
            </div>

            <AddTransactionModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAdd={addTransaction}
            />
        </DashboardLayout>
    );
};

export default Dashboard;
