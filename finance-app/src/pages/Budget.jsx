import React, { useMemo } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { AlertTriangle, CheckCircle } from 'lucide-react';
import { useData } from '../context/DataContext';
import { formatCurrency } from '../utils/format';

const BUDGET_LIMITS = {
    'Housing': 1500,
    'Food': 600,
    'Transport': 400,
    'Entertainment': 300,
    'Shopping': 500,
    'Health': 200,
    'Education': 300,
    'Other': 200
};

const BudgetPage = () => {
    const { transactions } = useData();

    // Calculate spent per category for current month
    const budgets = useMemo(() => {
        const currentMonth = new Date().getMonth();
        const categorySpent = {};

        transactions.forEach(t => {
            const tDate = new Date(t.date);
            if (t.type === 'expense' && tDate.getMonth() === currentMonth) {
                if (categorySpent[t.category]) {
                    categorySpent[t.category] += t.amount;
                } else {
                    categorySpent[t.category] = t.amount;
                }
            }
        });

        return Object.keys(BUDGET_LIMITS).map(category => {
            const spent = categorySpent[category] || 0;
            const limit = BUDGET_LIMITS[category];
            const color = spent > limit ? 'bg-danger' :
                spent > limit * 0.8 ? 'bg-accent' : 'bg-success';

            return {
                category,
                limit,
                spent,
                color
            };
        });
    }, [transactions]);

    return (
        <DashboardLayout>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-text-primary mb-1">Budgeting</h1>
                    <p className="text-text-secondary">Keep your spending in check (Monthly).</p>
                </div>
                {/* <button className="btn btn-primary">
                    <Plus size={20} /> Create Budget
                </button> */}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {budgets.map((budget, index) => {
                    const percentage = Math.min((budget.spent / budget.limit) * 100, 100);
                    const isOverBudget = budget.spent > budget.limit;

                    return (
                        <div key={index} className="card">
                            <div className="flex justify-between items-end mb-2">
                                <div>
                                    <h4 className="font-bold text-text-primary capitalize">{budget.category}</h4>
                                    <p className="text-xs text-text-secondary">{formatCurrency(budget.spent)} of {formatCurrency(budget.limit)}</p>
                                </div>
                                <span className={`text-sm font-bold ${isOverBudget ? 'text-danger' : 'text-success'}`}>
                                    {Math.round(percentage)}%
                                </span>
                            </div>

                            <div className="mb-2 flex items-end gap-1">
                                <span className="text-2xl font-bold text-text-primary">${budget.spent.toFixed(0)}</span>
                                <span className="text-sm text-text-muted mb-1">/ ${budget.limit}</span>
                            </div>

                            <div className="w-full bg-surface-secondary h-3 rounded-full overflow-hidden">
                                <div
                                    className={`h-full rounded-full transition-all duration-500 ${isOverBudget ? 'bg-danger' : budget.color}`}
                                    style={{ width: `${percentage}%` }}
                                ></div>
                            </div>

                            <div className="mt-4 text-xs font-medium text-text-secondary flex justify-between">
                                <span>{percentage.toFixed(0)}% Used</span>
                                <span>${(budget.limit - budget.spent).toFixed(2)} Remaining</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </DashboardLayout>
    );
};

export default BudgetPage;
