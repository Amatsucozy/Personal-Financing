import React from 'react';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import { useData } from '../context/DataContext';
import { formatCurrency } from '../utils/format';

const DashboardStats = () => {
    const { stats } = useData();

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="card">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-full text-primary">
                        <Wallet size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-text-secondary font-medium">Total Balance</p>
                        <h2 className="text-2xl font-bold text-text-primary">{formatCurrency(stats.totalBalance)}</h2>
                    </div>
                </div>
            </div>

            <div className="card">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-success/10 rounded-full text-success">
                        <TrendingUp size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-text-secondary font-medium">Monthly Income</p>
                        <h2 className="text-2xl font-bold text-text-primary">{formatCurrency(stats.monthlyIncome)}</h2>
                    </div>
                </div>
            </div>

            <div className="card">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-danger/10 rounded-full text-danger">
                        <TrendingDown size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-text-secondary font-medium">Monthly Expenses</p>
                        <h2 className="text-2xl font-bold text-text-primary">{formatCurrency(stats.monthlyExpense)}</h2>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardStats;
