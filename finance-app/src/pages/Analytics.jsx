import React, { useMemo } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, AreaChart, Area, XAxis, YAxis, CartesianGrid } from 'recharts';
import { useData } from '../context/DataContext';
import { formatCurrency } from '../utils/format';

const COLORS = ['#0F172A', '#F59E0B', '#10B981', '#F43F5E', '#6366F1', '#8B5CF6', '#EC4899'];

const AnalyticsPage = () => {
    const { transactions, chartData } = useData();

    // Calculate Category Data
    const categoryData = useMemo(() => {
        const categoryMap = {};
        transactions.filter(t => t.type === 'expense').forEach(t => {
            if (categoryMap[t.category]) {
                categoryMap[t.category] += t.amount;
            } else {
                categoryMap[t.category] = t.amount;
            }
        });

        return Object.keys(categoryMap).map((cat, index) => ({
            name: cat,
            value: categoryMap[cat],
            color: COLORS[index % COLORS.length]
        })).sort((a, b) => b.value - a.value);
    }, [transactions]);

    // Format trend data for the AreaChart (using existing chartData from context which is monthly)
    const trendData = chartData.map(item => ({
        name: item.name,
        savings: item.income - item.expense
    }));

    return (
        <DashboardLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-text-primary mb-1">Analytics</h1>
                <p className="text-text-secondary">Deep dive into your spending habits.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Category Breakdown */}
                <div className="card h-[400px]">
                    <h3 className="text-lg font-bold text-text-primary mb-4">Expense Breakdown</h3>
                    {categoryData.length > 0 ? (
                        <ResponsiveContainer width="100%" height="90%">
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={80}
                                    outerRadius={120}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                    ))}
                                </Pie>
                                <Tooltip
                                    formatter={(value) => formatCurrency(value)}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Legend verticalAlign="bottom" height={36} iconType="circle" />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="h-full flex items-center justify-center text-text-secondary">
                            No expense data available
                        </div>
                    )}
                </div>

                {/* Savings Trend */}
                <div className="card h-[400px]">
                    <h3 className="text-lg font-bold text-text-primary mb-4">Savings Trend</h3>
                    <ResponsiveContainer width="100%" height="90%">
                        <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B' }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B' }} tickFormatter={(val) => formatCurrency(val)} />
                            <Tooltip
                                formatter={(value) => formatCurrency(value)}
                                contentStyle={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-surface-border)' }}
                            />
                            <Legend />
                            <Area type="monotone" dataKey="savings" stroke="var(--color-primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorSavings)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default AnalyticsPage;
