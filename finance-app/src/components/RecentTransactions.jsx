import React from 'react';
import { ArrowUpRight, ArrowDownLeft, MoreHorizontal } from 'lucide-react';
import clsx from 'clsx';

const RecentTransactions = ({ transactions }) => {
    return (
        <div className="card h-full">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-text-primary">Recent Transactions</h3>
                <button className="text-sm font-medium text-primary hover:text-primary-light transition-colors">
                    View All
                </button>
            </div>

            <div className="space-y-4">
                {transactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between group p-2 rounded-lg hover:bg-surface-secondary/50 transition-colors cursor-pointer">
                        <div className="flex items-center gap-4">
                            <div className={clsx(
                                "w-10 h-10 rounded-full flex items-center justify-center",
                                transaction.type === 'income' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
                            )}>
                                {transaction.type === 'income' ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                            </div>
                            <div>
                                <p className="font-medium text-text-primary text-sm">{transaction.title}</p>
                                <p className="text-xs text-text-secondary">{transaction.category} • {transaction.date}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <span className={clsx(
                                "font-bold text-sm",
                                transaction.type === 'income' ? 'text-success' : 'text-text-primary'
                            )}>
                                {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                            </span>
                            <button className="text-text-muted hover:text-text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                <MoreHorizontal size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecentTransactions;
