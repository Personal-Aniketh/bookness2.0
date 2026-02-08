import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Menu, X, LogOut } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { useCartStore } from '../../store/useCartStore';

export const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { user, isAuthenticated, logout } = useAuthStore();
    const { items } = useCartStore();
    const location = useLocation();
    const navigate = useNavigate();

    const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Catalog', path: '/books' },
        { name: 'About', path: '/#about' },
    ];

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-bhutan-saffron/20 dark:bg-bhutan-dark/80 transition-all">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-3 group">
                        <div className="h-10 w-10 bg-bhutan-crimson rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform">
                            <span className="text-white font-bold text-xl">B</span>
                        </div>
                        <span className="text-2xl font-playfair font-bold bg-clip-text text-transparent bg-gradient-to-r from-bhutan-crimson to-bhutan-saffron">
                            Booknese
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-10">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`text-sm font-medium transition-colors hover:text-bhutan-saffron ${location.pathname === link.path ? 'text-bhutan-saffron' : 'text-gray-600 dark:text-gray-300'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}

                        <div className="flex items-center space-x-5 pl-10 border-l border-gray-100 dark:border-gray-800">
                            <button className="p-2 text-gray-400 hover:text-bhutan-saffron transition-colors">
                                <Search className="h-5 w-5" />
                            </button>

                            <Link to="/books" className="relative p-2 text-gray-400 hover:text-bhutan-saffron transition-colors">
                                <ShoppingCart className="h-5 w-5" />
                                {cartCount > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-bhutan-crimson text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                                        {cartCount}
                                    </span>
                                )}
                            </Link>

                            {isAuthenticated ? (
                                <div className="flex items-center space-x-4">
                                    <Link to={user?.role === 'Author' ? '/author' : '/reader'}>
                                        <img
                                            src={user?.avatar}
                                            alt={user?.name}
                                            className="h-10 w-10 rounded-full border-2 border-bhutan-saffron shadow-md hover:scale-105 transition-transform"
                                        />
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                    >
                                        <LogOut className="h-5 w-5" />
                                    </button>
                                </div>
                            ) : (
                                <Link
                                    to="/auth"
                                    className="bg-bhutan-dark text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-xl hover:scale-105 transition-all dark:bg-white dark:text-bhutan-dark"
                                >
                                    Sign In
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="p-2 text-gray-600 dark:text-gray-300"
                        >
                            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white dark:bg-bhutan-dark border-b border-gray-100 dark:border-gray-800 animate-in slide-in-from-top duration-300">
                    <div className="px-4 pt-2 pb-6 space-y-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="block px-4 py-3 text-base font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex justify-between items-center px-4">
                            <Link to="/auth" className="text-bhutan-saffron font-bold text-sm">Sign In</Link>
                            <Link to="/books" className="relative p-2">
                                <ShoppingCart className="h-6 w-6" />
                                {cartCount > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-bhutan-crimson text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center">
                                        {cartCount}
                                    </span>
                                )}
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};
