import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import type { UserRole } from '../store/useAuthStore';
import { Mail, Lock, User, Briefcase, ArrowRight, BookOpen } from 'lucide-react';
import { toast } from 'sonner';

export const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [role, setRole] = useState<UserRole>('Reader');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');

    const navigate = useNavigate();
    const login = useAuthStore((state) => state.login);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const mockUser = {
            id: Math.random().toString(36).substr(2, 9),
            name: isLogin ? 'Demo User' : name,
            email,
            role: isLogin ? (email.includes('author') ? 'Author' : 'Reader') : role,
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
        };

        login(mockUser);
        toast.success(`Welcome back, ${mockUser.name}!`);
        navigate(mockUser.role === 'Author' ? '/author' : '/');
    };

    return (
        <div className="min-h-screen pt-24 pb-12 flex items-center justify-center bhutan-pattern px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md w-full glass-card p-8 rounded-[2.5rem] shadow-2xl"
            >
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-playfair font-bold text-gray-900 dark:text-white mb-2">
                        {isLogin ? 'Kuzuzangpo!' : 'Join the Community'}
                    </h1>
                    <p className="text-gray-500 font-inter">
                        {isLogin ? 'Welcome back to Booknese' : 'Start your literary journey today'}
                    </p>
                </div>

                <div className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-2xl mb-8">
                    <button
                        onClick={() => setIsLogin(true)}
                        className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${isLogin ? 'bg-white dark:bg-gray-700 shadow-sm text-bhutan-saffron' : 'text-gray-500'
                            }`}
                    >
                        Login
                    </button>
                    <button
                        onClick={() => setIsLogin(false)}
                        className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${!isLogin ? 'bg-white dark:bg-gray-700 shadow-sm text-bhutan-saffron' : 'text-gray-500'
                            }`}
                    >
                        Register
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {!isLogin && (
                        <>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-bhutan-saffron outline-none dark:bg-gray-900 dark:border-gray-700"
                                />
                            </div>
                            <div className="flex space-x-4 mb-4">
                                <button
                                    type="button"
                                    onClick={() => setRole('Reader')}
                                    className={`flex-1 py-3 px-4 rounded-xl border-2 flex flex-col items-center transition-all ${role === 'Reader' ? 'border-bhutan-saffron bg-bhutan-saffron/5' : 'border-gray-100 opacity-60'
                                        }`}
                                >
                                    <BookOpen className={`h-6 w-6 mb-1 ${role === 'Reader' ? 'text-bhutan-saffron' : 'text-gray-400'}`} />
                                    <span className="text-xs font-bold">Reader</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setRole('Author')}
                                    className={`flex-1 py-3 px-4 rounded-xl border-2 flex flex-col items-center transition-all ${role === 'Author' ? 'border-bhutan-crimson bg-bhutan-crimson/5' : 'border-gray-100 opacity-60'
                                        }`}
                                >
                                    <Briefcase className={`h-6 w-6 mb-1 ${role === 'Author' ? 'text-bhutan-crimson' : 'text-gray-400'}`} />
                                    <span className="text-xs font-bold">Author</span>
                                </button>
                            </div>
                        </>
                    )}

                    <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                            type="email"
                            placeholder="Email Address"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-bhutan-saffron outline-none dark:bg-gray-900 dark:border-gray-700"
                        />
                    </div>

                    <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                            type="password"
                            placeholder="Password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-bhutan-saffron outline-none dark:bg-gray-900 dark:border-gray-700"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-bhutan-saffron text-white py-4 rounded-2xl font-bold shadow-lg shadow-bhutan-saffron/20 hover:scale-[1.02] transition-all flex items-center justify-center space-x-2"
                    >
                        <span>{isLogin ? 'Enter Booknese' : 'Create Account'}</span>
                        <ArrowRight className="h-5 w-5" />
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <button
                        onClick={() => navigate('/')}
                        className="text-sm font-medium text-gray-500 hover:text-bhutan-saffron transition-colors"
                    >
                        Continue as Guest
                    </button>
                </div>
            </motion.div>
        </div>
    );
};
