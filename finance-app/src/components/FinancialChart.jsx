import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { formatCurrency } from '../utils/format';

const FinancialChart = ({ data }) => {
    return (
        <div className="card h-[400px] flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-bold text-text-primary">Financial Analysis</h3>
                    <p className="text-sm text-text-secondary">Income vs Expenses over the last 6 months</p>
                </div>
                <select className="bg-surface-secondary border border-surface-border text-sm rounded-lg px-3 py-1 outline-none focus:ring-1 focus:ring-primary/50">
                    <option>Last 6 Months</option>
                    <option>Last Year</option>
                </select>
            </div>

            <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#64748B', fontSize: 12 }}
                            dy={10}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#64748B', fontSize: 12 }}
                            tickFormatter={(value) => `$${value}`}
                        />
                        <Tooltip
                            cursor={{ fill: '#F1F5F9' }}
                            contentStyle={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-surface-border)' }}
                            itemStyle={{ color: 'var(--color-text-primary)' }}
                            formatter={(value) => [formatCurrency(value), "Amount"]}
                        />
                        <Legend
                            verticalAlign="top"
                            height={36}
                            iconType="circle"
                        />
                        <Bar
                            name="Income"
                            dataKey="income"
                            fill="#10B981"
                            radius={[4, 4, 0, 0]}
                            barSize={32}
                        />
                        <Bar
                            name="Expense"
                            dataKey="expense"
                            fill="#F43F5E"
                            radius={[4, 4, 0, 0]}
                            barSize={32}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default FinancialChart;
