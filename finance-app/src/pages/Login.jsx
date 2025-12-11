import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, AlertCircle } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            setError('');
            setLoading(true);
            await login(email, password);
            navigate('/');
        } catch (err) {
            console.error(err);
            setError('Failed to log in. Please check your credentials.');
        }

        setLoading(false);
    }

    // Auto-fill demo credentials for convenience if user has no keys yet
    const handleDemoClick = () => {
        setEmail('demo@example.com');
        setPassword('password123');
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-surface-secondary px-4">
            <div className="card w-full max-w-md p-8">
                <div className="text-center mb-8">
                    <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                        <span className="text-white font-bold text-2xl">$</span>
                    </div>
                    <h2 className="text-2xl font-bold text-text-primary">Welcome Back</h2>
                    <p className="text-text-secondary mt-1">Sign in to manage your finances</p>
                </div>

                {error && (
                    <div className="bg-danger/10 text-danger p-3 rounded-lg mb-4 text-sm flex items-center gap-2">
                        <AlertCircle size={16} /> {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-text-secondary mb-1">Email</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                            <input
                                type="email"
                                required
                                className="input pl-10"
                                placeholder="name@company.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>
                    <div>
                        <Link to="#" className="text-xs font-medium text-primary hover:underline float-right mb-1">Forgot Password?</Link>
                        <label className="block text-sm font-medium text-text-secondary mb-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                            <input
                                type="password"
                                required
                                className="input pl-10"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <button disabled={loading} className="btn btn-primary w-full py-2.5">
                        {loading ? 'Signing In...' : 'Sign In'}
                    </button>

                    <button type="button" onClick={handleDemoClick} className="btn btn-ghost w-full py-2 text-xs">
                        Fill Demo Credentials
                    </button>
                </form>

                <p className="mt-8 text-center text-sm text-text-secondary">
                    Don't have an account? <Link to="/register" className="text-primary font-medium hover:underline">Sign up</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
