import React from 'react';
import { ArrowUpRight, ArrowDownLeft, Search } from 'lucide-react';
import { useData } from '../context/DataContext';
import { formatCurrency } from '../utils/format';

const RecentTransactions = () => {
    const { transactions } = useData();

    const recentTransactions = transactions.slice(0, 5);

    return (
        <div className="card">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-text-primary">Recent Transactions</h3>
                <button className="text-sm text-primary hover:text-primary-light font-medium">View All</button>
            </div>

            <div className="space-y-4">
                {recentTransactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-3 hover:bg-surface-secondary rounded-lg transition-colors cursor-pointer group">
                        <div className="flex items-center gap-4">
                            <div className={`p-2 rounded-full ${transaction.type === 'income' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`}>
                                {transaction.type === 'income' ? <ArrowUpRight size={20} /> : <ArrowDownLeft size={20} />}
                            </div>
                            <div>
                                <p className="font-medium text-text-primary">{transaction.title}</p>
                                <p className="text-xs text-text-secondary">{transaction.category} • {new Date(transaction.date).toLocaleDateString()}</p>
                            </div>
                        </div>
                        <span className={`font-bold ${transaction.type === 'income' ? 'text-success' : 'text-danger'}`}>
                            {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecentTransactions;
