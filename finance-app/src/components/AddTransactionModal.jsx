import React, { useState } from 'react';
import { X, Check } from 'lucide-react';

const AddTransactionModal = ({ isOpen, onClose, onAdd }) => {
    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState('expense');
    const [category, setCategory] = useState('Food');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onAdd({
            title,
            amount: parseFloat(amount),
            type,
            category,
            date,
            status: 'Completed' // Default status
        });

        // Reset form
        setTitle('');
        setAmount('');
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-surface w-full max-w-md rounded-xl shadow-2xl border border-surface-border transform transition-all animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between p-6 border-b border-surface-border">
                    <h3 className="text-xl font-bold text-text-primary">Add Transaction</h3>
                    <button onClick={onClose} className="text-text-secondary hover:text-text-primary transition-colors">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-text-secondary mb-1">Title</label>
                        <input
                            type="text"
                            required
                            className="input"
                            placeholder="e.g. Grocery Shopping"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-text-secondary mb-1">Amount</label>
                            <input
                                type="number"
                                step="0.01"
                                required
                                className="input"
                                placeholder="0.00"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-text-secondary mb-1">Date</label>
                            <input
                                type="date"
                                required
                                className="input"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-text-secondary mb-1">Type</label>
                            <div className="flex rounded-lg border border-surface-border overflow-hidden">
                                <button
                                    type="button"
                                    onClick={() => setType('income')}
                                    className={`flex-1 py-2 text-sm font-medium transition-colors ${type === 'income' ? 'bg-success text-white' : 'bg-surface hover:bg-surface-secondary text-text-secondary'}`}
                                >
                                    Income
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setType('expense')}
                                    className={`flex-1 py-2 text-sm font-medium transition-colors ${type === 'expense' ? 'bg-danger text-white' : 'bg-surface hover:bg-surface-secondary text-text-secondary'}`}
                                >
                                    Expense
                                </button>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-text-secondary mb-1">Category</label>
                            <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
                                <option>Housing</option>
                                <option>Food</option>
                                <option>Transport</option>
                                <option>Entertainment</option>
                                <option>Shopping</option>
                                <option>Health</option>
                                <option>Education</option>
                                <option>Salary</option>
                                <option>Freelance</option>
                                <option>Investment</option>
                                <option>Other</option>
                            </select>
                        </div>
                    </div>

                    <div className="pt-4">
                        <button type="submit" className="btn btn-primary w-full">
                            <Check size={20} /> Save Transaction
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddTransactionModal;
