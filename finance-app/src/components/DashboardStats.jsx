import React from 'react';
import { DollarSign, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';
import clsx from 'clsx';

const StatCard = ({ title, amount, icon: Icon, trend, color, trendValue }) => {
    const colorStyles = {
        primary: 'bg-primary/10 text-primary',
        success: 'bg-success/10 text-success',
        danger: 'bg-danger/10 text-danger',
        accent: 'bg-accent/10 text-accent',
    };

    return (
        <div className="card flex items-start justify-between">
            <div>
                <p className="text-sm font-medium text-text-secondary mb-1">{title}</p>
                <h3 className="text-2xl font-bold text-text-primary mb-2">
                    ${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </h3>
                <div className="flex items-center gap-1 text-xs font-medium">
                    {trend === 'up' ? (
                        <span className="text-success flex items-center gap-0.5">
                            <TrendingUp size={12} /> +{trendValue}%
                        </span>
                    ) : (
                        <span className="text-danger flex items-center gap-0.5">
                            <TrendingDown size={12} /> {trendValue}%
                        </span>
                    )}
                    <span className="text-text-muted">vs last month</span>
                </div>
            </div>
            <div className={clsx("p-3 rounded-xl", colorStyles[color])}>
                <Icon size={24} />
            </div>
        </div>
    );
};

const DashboardStats = ({ stats }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
                title="Total Balance"
                amount={stats.totalBalance}
                icon={DollarSign}
                color="primary"
                trend="up"
                trendValue="2.5"
            />
            <StatCard
                title="Total Income"
                amount={stats.monthlyIncome}
                icon={TrendingUp}
                color="success"
                trend="up"
                trendValue="12.0"
            />
            <StatCard
                title="Total Expenses"
                amount={stats.monthlyExpense}
                icon={TrendingDown}
                color="danger"
                trend="down"
                trendValue="-4.3"
            />
            <StatCard
                title="Total Savings"
                amount={stats.savings}
                icon={PiggyBank}
                color="accent"
                trend="up"
                trendValue="8.1"
            />
        </div>
    );
};

export default DashboardStats;
