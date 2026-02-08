import { BookOpen, Clock, Award, ChevronRight, Settings, Library, User } from 'lucide-react';
import { MOCK_BOOKS } from '../data/mockData';
import { useAuthStore } from '../store/useAuthStore';
import { Link } from 'react-router-dom';

export const ReaderDashboard = () => {
    const user = useAuthStore((state) => state.user);

    // Mocking purchased books
    const myBooks = MOCK_BOOKS.slice(0, 3);

    return (
        <div className="min-h-screen pt-16 bg-gray-50 dark:bg-bhutan-dark/10 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white dark:bg-bhutan-dark border-r border-gray-100 dark:border-gray-800 hidden lg:flex flex-col pt-8">
                <div className="px-6 mb-10 text-center">
                    <div className="h-20 w-20 rounded-full bg-bhutan-saffron/10 mx-auto flex items-center justify-center border-2 border-bhutan-saffron/20 mb-4">
                        <User className="h-10 w-10 text-bhutan-saffron" />
                    </div>
                    <h2 className="font-bold text-lg">{user?.name || 'Reader'}</h2>
                    <p className="text-xs text-gray-400 font-inter uppercase tracking-widest">Premium Member</p>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    {[
                        { name: 'My Library', icon: <Library className="h-5 w-5" />, active: true },
                        { name: 'Collections', icon: <BookOpen className="h-5 w-5" />, active: false },
                        { name: 'Badges & Rewards', icon: <Award className="h-5 w-5" />, active: false },
                        { name: 'Reading Progress', icon: <Clock className="h-5 w-5" />, active: false },
                        { name: 'Settings', icon: <Settings className="h-5 w-5" />, active: false },
                    ].map((item) => (
                        <button
                            key={item.name}
                            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all font-inter text-sm font-semibold ${item.active
                                    ? 'bg-bhutan-saffron text-white shadow-lg shadow-bhutan-saffron/20'
                                    : 'text-gray-500 hover:bg-gray-50 hover:text-bhutan-saffron dark:hover:bg-gray-800'
                                }`}
                        >
                            {item.icon}
                            <span>{item.name}</span>
                        </button>
                    ))}
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-y-auto">
                <div className="max-w-5xl">
                    <header className="mb-12">
                        <h1 className="text-3xl font-playfair font-bold text-gray-900 dark:text-white mb-2">My Library</h1>
                        <p className="text-gray-500 font-inter">Continue your journey where you left off.</p>
                    </header>

                    {/* Currently Reading */}
                    <section className="mb-12">
                        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6 font-inter">Currently Reading</h2>
                        <div className="glass-card p-6 rounded-[2rem] flex flex-col md:flex-row gap-8 items-center">
                            <img
                                src={myBooks[0].coverImage}
                                alt={myBooks[0].title}
                                className="w-32 aspect-[2/3] object-cover rounded-xl shadow-lg shadow-bhutan-saffron/10"
                            />
                            <div className="flex-1 text-center md:text-left">
                                <h3 className="text-2xl font-playfair font-bold mb-1">{myBooks[0].title}</h3>
                                <p className="text-bhutan-saffron font-medium mb-4">by {myBooks[0].author}</p>

                                <div className="mb-6">
                                    <div className="flex justify-between text-xs font-bold mb-2">
                                        <span className="text-gray-400">Progress</span>
                                        <span className="text-bhutan-crimson">64%</span>
                                    </div>
                                    <div className="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-bhutan-crimson rounded-full" style={{ width: '64%' }} />
                                    </div>
                                </div>

                                <Link
                                    to={`/read/${myBooks[0].id}`}
                                    className="inline-flex items-center space-x-2 bg-bhutan-dark text-white dark:bg-white dark:text-bhutan-dark px-8 py-3 rounded-full font-bold shadow-lg transition-transform hover:scale-105"
                                >
                                    <span>Continue Reading</span>
                                    <ChevronRight className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>
                    </section>

                    {/* Grid of purchased books */}
                    <section>
                        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6 font-inter">Purchased Books</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                            {myBooks.map((book) => (
                                <div key={book.id} className="group flex flex-col items-center text-center">
                                    <div className="relative mb-4 overflow-hidden rounded-xl shadow-md group-hover:shadow-xl transition-all">
                                        <img
                                            src={book.coverImage}
                                            alt={book.title}
                                            className="aspect-[2/3] object-cover w-full scale-100 group-hover:scale-105 transition-transform"
                                        />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <Link to={`/read/${book.id}`} className="bg-white text-bhutan-dark px-4 py-2 rounded-full font-bold text-xs uppercase tracking-wider">Read</Link>
                                        </div>
                                    </div>
                                    <h4 className="font-bold text-sm line-clamp-1">{book.title}</h4>
                                    <p className="text-xs text-gray-400">{book.author}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
};
