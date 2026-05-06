import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';

function Auth() {
    const [mode, setMode] = useState('login'); // 'login' | 'register'
    const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (mode === 'register') {
            if (!formData.name.trim()) return setError('Please enter your full name.');
            if (!formData.email.trim()) return setError('Please enter your email address.');
            if (formData.password.length < 6) return setError('Password must be at least 6 characters.');
            if (formData.password !== formData.confirmPassword) return setError('Passwords do not match.');
        } else {
            if (!formData.email.trim()) return setError('Please enter your email address.');
            if (!formData.password) return setError('Please enter your password.');
        }

        setLoading(true);
        try {
            let response;
            if (mode === 'register') {
                response = await authAPI.register({
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                });
            } else {
                response = await authAPI.login({
                    email: formData.email,
                    password: formData.password,
                });
            }
            login(response.data.user, response.data.access_token);
            navigate('/setup');
        } catch (err) {
            setError(err.response?.data?.detail || 'Something went wrong. Please try again.');
            setLoading(false);
        }
    };

    const switchMode = (newMode) => {
        setMode(newMode);
        setError('');
        setFormData({ name: '', email: '', password: '', confirmPassword: '' });
    };

    return (
        <div className="min-h-screen bg-ui-bg relative overflow-hidden font-inter flex flex-col">
            {/* Background decorations */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-96 bg-primary/5 blur-[120px] rounded-full -z-10" />
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/5 blur-[100px] rounded-full -z-10" />

            {/* Header */}
            <nav className="glass-header px-6 py-4">
                <div className="container mx-auto flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-black group-hover:scale-105 transition-transform">P</div>
                        <span className="text-xl font-outfit font-black tracking-tight text-soft-dark">PathWise<span className="text-primary">.ai</span></span>
                    </Link>
                    <div className="text-xs font-bold text-secondary uppercase tracking-[0.2em]">
                        {mode === 'login' ? 'Sign In to Continue' : 'Create Your Account'}
                    </div>
                </div>
            </nav>

            {/* Main content */}
            <div className="flex-1 flex items-center justify-center px-4 py-16">
                <div className="w-full max-w-md animate-fade-in">

                    {/* Card */}
                    <div className="card-professional shadow-xl shadow-primary/5 overflow-hidden">

                        {/* Tab toggle */}
                        <div className="flex mb-8 bg-slate-50 rounded-xl p-1 gap-1">
                            <button
                                type="button"
                                onClick={() => switchMode('login')}
                                className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all duration-200 ${mode === 'login'
                                        ? 'bg-white text-soft-dark shadow-sm'
                                        : 'text-secondary hover:text-soft-dark'
                                    }`}
                            >
                                Sign In
                            </button>
                            <button
                                type="button"
                                onClick={() => switchMode('register')}
                                className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all duration-200 ${mode === 'register'
                                        ? 'bg-white text-soft-dark shadow-sm'
                                        : 'text-secondary hover:text-soft-dark'
                                    }`}
                            >
                                Create Account
                            </button>
                        </div>

                        {/* Heading */}
                        <div className="mb-8">
                            <h1 className="text-2xl font-outfit font-black text-soft-dark mb-2">
                                {mode === 'login' ? 'Welcome back.' : 'Start your journey.'}
                            </h1>
                            <p className="text-secondary text-sm font-medium">
                                {mode === 'login'
                                    ? 'Sign in to continue building your learning path.'
                                    : 'Create an account to get your personalized AI learning path.'}
                            </p>
                        </div>

                        {/* Error */}
                        {error && (
                            <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 flex items-start gap-3 animate-slide-up">
                                <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                                <p className="text-sm font-medium">{error}</p>
                            </div>
                        )}

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Name field (register only) */}
                            {mode === 'register' && (
                                <div className="animate-slide-up">
                                    <label htmlFor="name" className="block text-xs font-bold text-secondary uppercase tracking-wider mb-2">
                                        Full Name
                                    </label>
                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        autoComplete="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Jane Doe"
                                        className="w-full px-4 py-3 rounded-xl border border-border-color bg-white text-soft-dark placeholder-slate-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                                    />
                                </div>
                            )}

                            {/* Email */}
                            <div>
                                <label htmlFor="email" className="block text-xs font-bold text-secondary uppercase tracking-wider mb-2">
                                    Email Address
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                    className="w-full px-4 py-3 rounded-xl border border-border-color bg-white text-soft-dark placeholder-slate-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                                />
                            </div>

                            {/* Password */}
                            <div>
                                <label htmlFor="password" className="block text-xs font-bold text-secondary uppercase tracking-wider mb-2">
                                    Password
                                </label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder={mode === 'register' ? 'At least 6 characters' : '••••••••'}
                                    className="w-full px-4 py-3 rounded-xl border border-border-color bg-white text-soft-dark placeholder-slate-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                                />
                            </div>

                            {/* Confirm Password (register only) */}
                            {mode === 'register' && (
                                <div className="animate-slide-up">
                                    <label htmlFor="confirmPassword" className="block text-xs font-bold text-secondary uppercase tracking-wider mb-2">
                                        Confirm Password
                                    </label>
                                    <input
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        type="password"
                                        autoComplete="new-password"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        placeholder="Repeat your password"
                                        className="w-full px-4 py-3 rounded-xl border border-border-color bg-white text-soft-dark placeholder-slate-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                                    />
                                </div>
                            )}

                            {/* Submit button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="btn-primary w-full h-12 text-sm mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                        </svg>
                                        {mode === 'login' ? 'Signing in…' : 'Creating account…'}
                                    </span>
                                ) : (
                                    <span className="flex items-center justify-center gap-2">
                                        {mode === 'login' ? 'Sign In' : 'Create Account & Continue'}
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                        </svg>
                                    </span>
                                )}
                            </button>
                        </form>

                        {/* Divider + switch */}
                        <div className="mt-6 text-center">
                            <p className="text-sm text-secondary">
                                {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
                                <button
                                    type="button"
                                    onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}
                                    className="font-bold text-primary hover:underline transition-all"
                                >
                                    {mode === 'login' ? 'Create one for free' : 'Sign in'}
                                </button>
                            </p>
                        </div>
                    </div>

                    {/* Back link */}
                    <div className="text-center mt-6">
                        <Link to="/" className="text-xs text-secondary hover:text-primary font-semibold transition-colors">
                            ← Back to Home
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Auth;
