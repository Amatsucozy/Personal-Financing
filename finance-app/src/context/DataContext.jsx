import React, { createContext, useContext, useEffect, useState } from 'react';
import { dbService } from '../services/db';
import { useAuth } from './AuthContext';

const DataContext = createContext();

export function useData() {
    return useContext(DataContext);
}

export function DataProvider({ children }) {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const { currentUser } = useAuth();

    // Load data when user logs in
    useEffect(() => {
        async function loadData() {
            if (!currentUser) {
                setTransactions([]);
                setLoading(false);
                return;
            }

            try {
                const data = await dbService.getTransactionsByUserId(currentUser.uid);

                // Sort by date desc (newest first)
                const sorted = data.sort((a, b) => new Date(b.date) - new Date(a.date));
                setTransactions(sorted);
            } catch (error) {
                console.error("Failed to load transactions:", error);
            }
            setLoading(false);
        }

        loadData();
    }, [currentUser]);

    // Derived Stats
    const stats = React.useMemo(() => {
        const totalBalance = transactions.reduce((acc, curr) =>
            curr.type === 'income' ? acc + curr.amount : acc - curr.amount, 0);

        const monthlyIncome = transactions
            .filter(t => t.type === 'income' && new Date(t.date).getMonth() === new Date().getMonth())
            .reduce((acc, curr) => acc + curr.amount, 0);

        const monthlyExpense = transactions
            .filter(t => t.type === 'expense' && new Date(t.date).getMonth() === new Date().getMonth())
            .reduce((acc, curr) => acc + curr.amount, 0);

        const savings = monthlyIncome - monthlyExpense;

        return { totalBalance, monthlyIncome, monthlyExpense, savings };
    }, [transactions]);

    // Chart Data Preparation
    const chartData = React.useMemo(() => {
        // Simple grouping by Month for the last 6 months (simplified)
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const currentMonth = new Date().getMonth();

        // Create map for last 6 months
        const last6Months = [];
        for (let i = 5; i >= 0; i--) {
            const d = new Date();
            d.setMonth(d.getMonth() - i);
            last6Months.push({
                monthIdx: d.getMonth(),
                name: months[d.getMonth()],
                income: 0,
                expense: 0
            });
        }

        transactions.forEach(t => {
            const tDate = new Date(t.date);
            const monthIdx = tDate.getMonth();
            const monthEntry = last6Months.find(m => m.monthIdx === monthIdx);

            if (monthEntry) {
                if (t.type === 'income') monthEntry.income += t.amount;
                else monthEntry.expense += t.amount;
            }
        });

        return last6Months;
    }, [transactions]);


    async function addTransaction(transaction) {
        // Add user ID to transaction for future multi-user support (locally it's just one DB)
        const newTx = { ...transaction, userId: currentUser?.uid, createdAt: new Date().toISOString() };
        const id = await dbService.addTransaction(newTx);
        setTransactions(prev => [{ ...newTx, id }, ...prev]);
        return id;
    }

    async function deleteTransaction(id) {
        await dbService.deleteTransaction(id);
        setTransactions(prev => prev.filter(t => t.id !== id));
    }

    const value = {
        transactions,
        stats,
        chartData,
        addTransaction,
        deleteTransaction,
        loading
    };

    return (
        <DataContext.Provider value={value}>
            {children}
        </DataContext.Provider>
    );
}
