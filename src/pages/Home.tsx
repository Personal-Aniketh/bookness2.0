import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, PenTool, Globe, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MOCK_BOOKS } from '../data/mockData';

export const Home = () => {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center pt-16 overflow-hidden bhutan-pattern">
                {/* Animated Orbs */}
                <div className="absolute top-1/4 -left-20 w-80 h-80 bg-bhutan-saffron/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-bhutan-crimson/5 rounded-full blur-3xl" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase bg-bhutan-saffron/10 text-bhutan-saffron rounded-full border border-bhutan-saffron/20 font-inter">
                                Cultural Heritage × Digital Future
                            </span>
                            <h1 className="text-5xl md:text-7xl font-playfair font-bold text-gray-900 dark:text-white leading-tight mb-6">
                                Preserving Bhutan’s Soul <br />
                                <span className="text-bhutan-crimson dark:text-bhutan-saffron">Through Stories.</span>
                            </h1>
                            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 font-inter leading-relaxed max-w-xl">
                                A modern digital home for Bhutanese authors and readers.
                                Explore sacred folklore, contemporary classics, and future masterpieces from the heart of the Himalayas.
                            </p>
                            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                                <Link
                                    to="/books"
                                    className="group flex items-center justify-center space-x-2 bg-bhutan-saffron text-white px-8 py-4 rounded-full font-bold shadow-xl shadow-bhutan-saffron/20 hover:scale-105 transition-all text-lg"
                                >
                                    <span>Explore Books</span>
                                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                </Link>
                                <Link
                                    to="/auth"
                                    className="flex items-center justify-center space-x-2 border-2 border-bhutan-crimson text-bhutan-crimson px-8 py-4 rounded-full font-bold hover:bg-bhutan-crimson hover:text-white transition-all text-lg"
                                >
                                    <PenTool className="h-5 w-5" />
                                    <span>Become an Author</span>
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="relative hidden lg:block"
                        >
                            <div className="relative z-10 glass-card p-4 rounded-[2rem] border-white/40 rotate-3 translate-x-10 shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=600"
                                    alt="Featured Book"
                                    className="rounded-2xl w-full h-[500px] object-cover"
                                />
                            </div>
                            <div className="absolute top-0 right-0 -z-10 w-full h-full bg-bhutan-saffron/20 rounded-[2rem] -rotate-6 translate-x-4 translate-y-4 blur-sm" />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Featured Books Section */}
            <section className="py-24 bg-white dark:bg-bhutan-dark">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl font-playfair font-bold text-gray-900 dark:text-white mb-2">Featured Stories</h2>
                            <p className="text-gray-500 font-inter">Handpicked masterpieces from our community.</p>
                        </div>
                        <Link to="/books" className="text-bhutan-saffron font-bold flex items-center hover:underline group font-inter">
                            View Catalog <ChevronRight className="h-4 w-4 ml-1 group-hover:ml-2 transition-all" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
                        {MOCK_BOOKS.map((book, i) => (
                            <motion.div
                                key={book.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                viewport={{ once: true }}
                                className="group cursor-pointer"
                            >
                                <div className="relative mb-4 overflow-hidden rounded-xl shadow-md group-hover:shadow-xl transition-all">
                                    <img
                                        src={book.coverImage}
                                        alt={book.title}
                                        className="aspect-[2/3] object-cover w-full group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <Link to={`/books/${book.id}`} className="bg-white text-bhutan-dark px-4 py-2 rounded-full font-bold text-sm">View Detail</Link>
                                    </div>
                                </div>
                                <h3 className="font-playfair font-bold text-gray-900 dark:text-white line-clamp-1 group-hover:text-bhutan-saffron transition-colors">
                                    {book.title}
                                </h3>
                                <p className="text-sm text-gray-500 font-inter uppercase tracking-wide">{book.author}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-gray-50 dark:bg-bhutan-dark/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            {
                                icon: <BookOpen className="h-8 w-8 text-bhutan-saffron" />,
                                title: "Vast Digital Library",
                                desc: "Access hundreds of Bhutanese titles in eBook and Audio formats instantly."
                            },
                            {
                                icon: <PenTool className="h-8 w-8 text-bhutan-crimson" />,
                                title: "Empowering Authors",
                                desc: "Publish your stories with our intuitive tools and reach a global audience."
                            },
                            {
                                icon: <Globe className="h-8 w-8 text-bhutan-blue" />,
                                title: "Cultural Preservation",
                                desc: "Digitizing traditional folklore to ensure it lives on for future generations."
                            }
                        ].map((feature, i) => (
                            <div key={i} className="glass-card p-10 rounded-3xl text-center hover:-translate-y-2 transition-transform">
                                <div className="mx-auto w-16 h-16 bg-white dark:bg-gray-800 rounded-2xl flex items-center justify-center shadow-lg border border-gray-100 dark:border-gray-700 mb-6">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-playfair font-bold mb-4">{feature.title}</h3>
                                <p className="text-gray-500 font-inter leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bhutan-pattern relative overflow-hidden">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h2 className="text-4xl md:text-5xl font-playfair font-bold text-gray-900 dark:text-white mb-8">
                        Start Your Bhutanese Literary Journey Today
                    </h2>
                    <div className="flex justify-center space-x-4">
                        <Link to="/auth" className="bg-bhutan-crimson text-white px-10 py-4 rounded-full font-bold shadow-2xl hover:bg-bhutan-crimson/90">Join Booknese</Link>
                    </div>
                </div>
            </section>
        </div>
    );
};
