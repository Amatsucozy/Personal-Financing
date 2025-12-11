import React, { useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { useData } from '../context/DataContext';
import { formatCurrency } from '../utils/format';
import AddTransactionModal from '../components/AddTransactionModal';
import { Search, Filter, Plus, Trash2, TrendingUp, TrendingDown } from 'lucide-react';

import clsx from 'clsx'; // Fixing missing import

const TransactionsPage = () => {
    const { transactions, addTransaction, deleteTransaction } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('All Types');

    const filteredTransactions = transactions.filter(tx => {
        const matchesSearch = tx.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = filterType === 'All Types' || tx.type.toLowerCase() === filterType.toLowerCase();
        return matchesSearch && matchesType;
    });

    return (
        <DashboardLayout>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-text-primary mb-1">Transactions</h1>
                    <p className="text-text-secondary">Manage and track your financial history.</p>
                </div>
                <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
                    <Plus size={20} /> Add transaction
                </button>
            </div>

            <div className="card">
                {/* Filters */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
                    <div className="relative w-full sm:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="input pl-10"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                        <button className="btn btn-ghost border border-surface-border">
                            <Filter size={18} /> Filter
                        </button>
                        <select
                            className="input w-auto"
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value)}
                        >
                            <option>All Types</option>
                            <option value="income">Income</option>
                            <option value="expense">Expense</option>
                        </select>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-surface-border">
                                <th className="pb-4 pt-2 px-4 text-sm font-medium text-text-secondary">Transaction</th>
                                <th className="pb-4 pt-2 px-4 text-sm font-medium text-text-secondary">Category</th>
                                <th className="pb-4 pt-2 px-4 text-sm font-medium text-text-secondary">Date</th>
                                <th className="pb-4 pt-2 px-4 text-sm font-medium text-text-secondary">Status</th>
                                <th className="pb-4 pt-2 px-4 text-sm font-medium text-text-secondary text-right">Amount</th>
                                <th className="pb-4 pt-2 px-4 text-sm font-medium text-text-secondary"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-surface-border">
                            {filteredTransactions.map((tx) => (
                                <tr key={tx.id} className="group hover:bg-surface-secondary/50 transition-colors">
                                    <td className="py-4 px-4">
                                        <div className="flex items-center gap-3">
                                            <div className={clsx(
                                                "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold",
                                                tx.type === 'income' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
                                            )}>
                                                {tx.title.charAt(0)}
                                            </div>
                                            <span className="font-medium text-text-primary">{tx.title}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 px-4 text-text-secondary text-sm">{tx.category}</td>
                                    <td className="py-4 px-4 text-text-secondary text-sm">{tx.date}</td>
                                    <td className="py-4 px-4">
                                        <span className={clsx(
                                            "px-2 py-1 rounded-full text-xs font-medium border",
                                            tx.status === 'Completed'
                                                ? 'bg-success/5 text-success border-success/20'
                                                : 'bg-accent/5 text-accent border-accent/20'
                                        )}>
                                            {tx.status}
                                        </span>
                                    </td>
                                    <td className={clsx(
                                        "py-4 px-4 text-right font-medium",
                                        tx.type === 'income' ? 'text-success' : 'text-text-primary'
                                    )}>
                                        {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                                    </td>
                                    <td className="py-4 px-4 text-right">
                                        <button
                                            onClick={() => deleteTransaction(tx.id)}
                                            className="text-text-muted hover:text-danger transition-colors p-1"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination placeholder */}
                <div className="flex items-center justify-between pt-6 border-t border-surface-border">
                    <p className="text-sm text-text-secondary">Showing {filteredTransactions.length} results</p>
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

export default TransactionsPage;
