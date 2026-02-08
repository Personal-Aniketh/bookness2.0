import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, Clock, Shield, ArrowLeft, Languages } from 'lucide-react';
import { MOCK_BOOKS, MOCK_REVIEWS } from '../data/mockData';
import type { BookFormat } from '../data/mockData';
import { useCartStore } from '../store/useCartStore';
import { useState } from 'react';
import { toast } from 'sonner';

export const BookDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const addItem = useCartStore((state) => state.addItem);
    const book = MOCK_BOOKS.find((b) => b.id === id);
    const [selectedFormat, setSelectedFormat] = useState<BookFormat>('eBook');

    if (!book) return <div className="pt-24 text-center">Book not found.</div>;

    const handleAddToCart = () => {
        addItem(book, selectedFormat);
        toast.success(`${book.title} added to cart!`);
    };

    return (
        <div className="min-h-screen pt-24 pb-12 bg-white dark:bg-bhutan-dark">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center space-x-2 text-gray-500 hover:text-bhutan-saffron mb-8 transition-colors"
                >
                    <ArrowLeft className="h-4 w-4" />
                    <span className="text-sm font-bold font-inter uppercase tracking-widest">Back to Catalog</span>
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
                    {/* Cover */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="relative"
                    >
                        <div className="aspect-[2/3] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-bhutan-crimson/10 border-8 border-white dark:border-gray-800">
                            <img src={book.coverImage} alt={book.title} className="w-full h-full object-cover" />
                        </div>
                    </motion.div>

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <div className="flex gap-2 mb-6">
                            {book.genres.map(g => (
                                <span key={g} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-[10px] font-bold uppercase tracking-widest rounded-full">
                                    {g}
                                </span>
                            ))}
                        </div>

                        <h1 className="text-5xl font-playfair font-bold text-gray-900 dark:text-white mb-4">
                            {book.title}
                        </h1>
                        <p className="text-2xl font-playfair italic text-bhutan-saffron mb-8">
                            by {book.author}
                        </p>

                        <div className="flex items-center space-x-6 mb-8 text-sm font-bold text-gray-400 font-inter uppercase tracking-widest">
                            <div className="flex items-center space-x-2">
                                <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                                <span className="text-gray-900 dark:text-white">{book.rating}</span>
                            </div>
                            <span>•</span>
                            <div className="flex items-center space-x-2">
                                <Languages className="h-4 w-4" />
                                <span>{book.language}</span>
                            </div>
                            <span>•</span>
                            <div className="flex items-center space-x-2">
                                <Clock className="h-4 w-4" />
                                <span>12h read</span>
                            </div>
                        </div>

                        <p className="text-gray-600 dark:text-gray-400 font-inter leading-relaxed text-lg mb-10">
                            {book.description}
                        </p>

                        {/* Formats */}
                        <div className="space-y-4 mb-10">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest font-inter">Available Formats</label>
                            <div className="grid grid-cols-3 gap-4">
                                {book.formats.map((f) => {
                                    const format = f as BookFormat;
                                    const priceKey = format.toLowerCase().replace(' ', '') as keyof typeof book.price;
                                    const price = book.price[priceKey] || book.price.ebook;

                                    return (
                                        <button
                                            key={format}
                                            onClick={() => setSelectedFormat(format)}
                                            className={`p-4 rounded-2xl border-2 transition-all text-left ${selectedFormat === format
                                                    ? 'border-bhutan-crimson bg-bhutan-crimson/5'
                                                    : 'border-gray-100 dark:border-gray-800 hover:border-bhutan-saffron'
                                                }`}
                                        >
                                            <p className="text-xs font-bold font-inter uppercase tracking-tighter mb-1">{format}</p>
                                            <p className="text-lg font-bold">Nu. {price}</p>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <button
                                onClick={handleAddToCart}
                                className="flex-1 bg-bhutan-crimson text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-bhutan-crimson/20 hover:scale-[1.02] transition-all flex items-center justify-center space-x-3"
                            >
                                <ShoppingCart className="h-5 w-5" />
                                <span>Buy Now</span>
                            </button>
                            <button className="px-8 border-2 border-gray-100 dark:border-gray-800 rounded-2xl font-bold hover:bg-gray-50 transition-colors">
                                Read Sample
                            </button>
                        </div>

                        <div className="mt-8 flex items-center space-x-3 p-4 bg-green-50 dark:bg-green-900/10 rounded-xl border border-green-100 dark:border-green-900/20">
                            <Shield className="h-5 w-5 text-green-500" />
                            <p className="text-xs font-medium text-green-700 dark:text-green-400">
                                Secure purchase & global Bhutanese literature distribution guaranteed.
                            </p>
                        </div>
                    </motion.div>
                </div>

                {/* Reviews Section */}
                <section className="border-t border-gray-100 dark:border-gray-800 pt-20">
                    <h2 className="text-3xl font-playfair font-bold mb-12">Reader Reviews</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {MOCK_REVIEWS.map((review) => (
                            <div key={review.id} className="p-6 bg-gray-50 dark:bg-gray-900/50 rounded-3xl border border-gray-100 dark:border-gray-800">
                                <div className="flex items-center space-x-4 mb-4">
                                    <img src={review.userAvatar} className="h-10 w-10 rounded-full" />
                                    <div>
                                        <p className="text-sm font-bold">{review.userName}</p>
                                        <div className="flex text-yellow-500">
                                            {[...Array(review.rating)].map((_, i) => <Star key={i} className="h-3 w-3 fill-current" />)}
                                        </div>
                                    </div>
                                </div>
                                <p className="text-gray-600 dark:text-gray-400 text-sm italic font-inter italic leading-relaxed">
                                    "{review.comment}"
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};
